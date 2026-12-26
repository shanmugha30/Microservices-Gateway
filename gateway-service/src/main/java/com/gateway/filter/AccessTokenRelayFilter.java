package com.gateway.filter;

import java.util.Arrays;
import java.util.List;

import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.HttpCookie;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;

import reactor.core.publisher.Mono;

@Component
public class AccessTokenRelayFilter implements GlobalFilter, Ordered {

    private static final String API_PATH_PREFIX = "/api/";
    private static final String ACCESS_TOKEN_COOKIE = "access_token=";

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        if (!exchange.getRequest().getPath().value().startsWith(API_PATH_PREFIX)) {
            return chain.filter(exchange);
        }

        HttpCookie accessToken = exchange.getRequest()
                .getCookies()
                .getFirst("access_token");
        if (accessToken == null || accessToken.getValue().isBlank()) {
            return chain.filter(exchange);
        }

        ServerWebExchange relayedExchange = exchange.mutate()
                .request(request -> request.headers(headers -> {
                    headers.setBearerAuth(accessToken.getValue());
                    removeAccessTokenCookie(headers);
                }))
                .build();

        return chain.filter(relayedExchange);
    }

    private void removeAccessTokenCookie(HttpHeaders headers) {
        List<String> cookieHeaders = headers.get(HttpHeaders.COOKIE);
        if (cookieHeaders == null) {
            return;
        }

        List<String> remainingCookies = cookieHeaders.stream()
                .flatMap(header -> Arrays.stream(header.split(";")))
                .map(String::trim)
                .filter(cookie -> !cookie.startsWith(ACCESS_TOKEN_COOKIE))
                .toList();

        if (remainingCookies.isEmpty()) {
            headers.remove(HttpHeaders.COOKIE);
        } else {
            headers.set(HttpHeaders.COOKIE, String.join("; ", remainingCookies));
        }
    }

    @Override
    public int getOrder() {
        return Ordered.LOWEST_PRECEDENCE - 1;
    }
}
