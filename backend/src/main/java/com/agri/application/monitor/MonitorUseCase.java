package com.agri.application.monitor;

import com.agri.config.CacheConfig;
import com.agri.domain.repository.EnvironmentDataRepository;
import com.agri.entity.EnvironmentData;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MonitorUseCase {
    private final EnvironmentDataRepository environmentDataRepository;

    public MonitorUseCase(EnvironmentDataRepository environmentDataRepository) {
        this.environmentDataRepository = environmentDataRepository;
    }

    public EnvironmentData latest() {
        return environmentDataRepository.latest();
    }

    @Cacheable(value = CacheConfig.MONITOR_HISTORY)
    public List<EnvironmentData> history() {
        return environmentDataRepository.history();
    }

    @CacheEvict(value = {CacheConfig.MONITOR_HISTORY, CacheConfig.DASHBOARD_OVERVIEW}, allEntries = true)
    public void save(EnvironmentData data) {
        environmentDataRepository.insert(data);
    }
}
