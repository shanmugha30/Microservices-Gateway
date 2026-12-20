package com.prep.model;

import java.util.List;

public record CursorPageResponse<T>(  List<T> questions,Boolean hasNext,
    int pageSize,
    Long nextCursor) {

}
