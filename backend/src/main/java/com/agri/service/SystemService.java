package com.agri.service;

import com.agri.application.system.SystemUseCase;
import com.agri.dto.CacheInfoResponse;
import com.agri.dto.SystemHealthResponse;
import org.springframework.stereotype.Service;

@Service
public class SystemService {
    private final SystemUseCase systemUseCase;

    public SystemService(SystemUseCase systemUseCase) {
        this.systemUseCase = systemUseCase;
    }

    public SystemHealthResponse health() {
        return systemUseCase.health();
    }

    public CacheInfoResponse cacheInfo() {
        return systemUseCase.cacheInfo();
    }

    public void clearAllCaches() {
        systemUseCase.clearAllCaches();
    }
}
