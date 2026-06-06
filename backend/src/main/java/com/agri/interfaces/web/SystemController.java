package com.agri.interfaces.web;

import com.agri.application.system.SystemUseCase;
import com.agri.common.Result;
import com.agri.dto.CacheInfoResponse;
import com.agri.dto.SystemHealthResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/system")
public class SystemController {
    private final SystemUseCase systemUseCase;

    public SystemController(SystemUseCase systemUseCase) {
        this.systemUseCase = systemUseCase;
    }

    @GetMapping("/health")
    public Result<SystemHealthResponse> health() {
        return Result.success(systemUseCase.health());
    }

    @GetMapping("/cache")
    public Result<CacheInfoResponse> cacheInfo() {
        return Result.success(systemUseCase.cacheInfo());
    }

    @PostMapping("/cache/clear")
    public Result<String> clearCache() {
        systemUseCase.clearAllCaches();
        return Result.success("缓存已清理");
    }
}
