package com.agri.config;

import com.github.benmanes.caffeine.cache.Caffeine;
import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cache.caffeine.CaffeineCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;
import java.util.concurrent.TimeUnit;

@Configuration
@EnableCaching
public class CacheConfig {
    public static final String DASHBOARD_OVERVIEW = "dashboardOverview";
    public static final String COURSE_LIST = "courseList";
    public static final String DEVICE_LIST = "deviceList";
    public static final String ALERT_LIST = "alertList";
    public static final String MONITOR_HISTORY = "monitorHistory";
    public static final int DEFAULT_TTL_SECONDS = 30;

    @Bean
    public CacheManager cacheManager() {
        CaffeineCacheManager manager = new CaffeineCacheManager();
        manager.setCacheNames(Arrays.asList(
                DASHBOARD_OVERVIEW,
                COURSE_LIST,
                DEVICE_LIST,
                ALERT_LIST,
                MONITOR_HISTORY
        ));
        manager.setCaffeine(Caffeine.newBuilder()
                .maximumSize(500)
                .expireAfterWrite(DEFAULT_TTL_SECONDS, TimeUnit.SECONDS));
        return manager;
    }
}
