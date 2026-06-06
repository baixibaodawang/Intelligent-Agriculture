package com.agri.application.alert;

import com.agri.config.CacheConfig;
import com.agri.domain.repository.AlertRepository;
import com.agri.entity.AlertEvent;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AlertUseCase {
    private final AlertRepository alertRepository;

    public AlertUseCase(AlertRepository alertRepository) {
        this.alertRepository = alertRepository;
    }

    @Cacheable(value = CacheConfig.ALERT_LIST)
    public List<AlertEvent> recent() {
        return alertRepository.recent();
    }

    @CacheEvict(value = {CacheConfig.ALERT_LIST, CacheConfig.DASHBOARD_OVERVIEW}, allEntries = true)
    public void resolve(Long id) {
        alertRepository.resolve(id);
    }
}
