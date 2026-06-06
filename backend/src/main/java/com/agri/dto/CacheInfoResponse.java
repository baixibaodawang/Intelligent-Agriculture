package com.agri.dto;

import java.util.List;

public class CacheInfoResponse {
    private String provider;
    private int cacheCount;
    private int defaultTtlSeconds;
    private List<String> cacheNames;

    public CacheInfoResponse() {
    }

    public CacheInfoResponse(String provider, int cacheCount, int defaultTtlSeconds, List<String> cacheNames) {
        this.provider = provider;
        this.cacheCount = cacheCount;
        this.defaultTtlSeconds = defaultTtlSeconds;
        this.cacheNames = cacheNames;
    }

    public String getProvider() {
        return provider;
    }

    public void setProvider(String provider) {
        this.provider = provider;
    }

    public int getCacheCount() {
        return cacheCount;
    }

    public void setCacheCount(int cacheCount) {
        this.cacheCount = cacheCount;
    }

    public int getDefaultTtlSeconds() {
        return defaultTtlSeconds;
    }

    public void setDefaultTtlSeconds(int defaultTtlSeconds) {
        this.defaultTtlSeconds = defaultTtlSeconds;
    }

    public List<String> getCacheNames() {
        return cacheNames;
    }

    public void setCacheNames(List<String> cacheNames) {
        this.cacheNames = cacheNames;
    }
}
