package com.agri.common;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class ResultTest {
    @Test
    void badRequestUsesClientErrorCode() {
        Result<Void> result = Result.badRequest("请输入农业问题");

        assertEquals(400, result.getCode());
        assertEquals("请输入农业问题", result.getMessage());
    }
}

