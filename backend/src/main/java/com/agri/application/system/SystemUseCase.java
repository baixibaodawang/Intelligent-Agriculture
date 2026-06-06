package com.agri.application.system;

import com.agri.config.CacheConfig;
import com.agri.dto.CacheInfoResponse;
import com.agri.dto.SystemHealthResponse;
import org.springframework.cache.Cache;
import org.springframework.cache.CacheManager;
import org.springframework.stereotype.Service;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

@Service
public class SystemUseCase {
    private final CacheManager cacheManager;
    private final DataSource dataSource;

    public SystemUseCase(CacheManager cacheManager, DataSource dataSource) {
        this.cacheManager = cacheManager;
        this.dataSource = dataSource;
    }

    public SystemHealthResponse health() {
        String databaseStatus = checkDatabase();

        SystemHealthResponse response = new SystemHealthResponse();
        response.setStatus("UP".equals(databaseStatus) ? "UP" : "DEGRADED");
        response.setAppName("智慧农业AI科普助学平台");
        response.setDatabase(databaseStatus);
        response.setCacheProvider(cacheManager.getClass().getSimpleName());
        response.setJavaVersion(System.getProperty("java.version"));
        response.setOsName(System.getProperty("os.name"));
        response.setTimestamp(System.currentTimeMillis());
        return response;
    }

    public CacheInfoResponse cacheInfo() {
        List<String> cacheNames = new ArrayList<String>(cacheManager.getCacheNames());
        return new CacheInfoResponse(
                cacheManager.getClass().getSimpleName(),
                cacheNames.size(),
                CacheConfig.DEFAULT_TTL_SECONDS,
                cacheNames
        );
    }

    public void clearAllCaches() {
        Collection<String> names = cacheManager.getCacheNames();
        for (String name : names) {
            Cache cache = cacheManager.getCache(name);
            if (cache != null) {
                cache.clear();
            }
        }
    }

    private String checkDatabase() {
        try (Connection connection = dataSource.getConnection()) {
            return connection.isValid(2) ? "UP" : "DOWN";
        } catch (SQLException exception) {
            return "DOWN";
        }
    }
}
