package com.agri.service;

import com.agri.application.monitor.MonitorUseCase;
import com.agri.entity.EnvironmentData;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MonitorService {
    private final MonitorUseCase monitorUseCase;

    public MonitorService(MonitorUseCase monitorUseCase) {
        this.monitorUseCase = monitorUseCase;
    }

    public EnvironmentData latest() {
        return monitorUseCase.latest();
    }

    public List<EnvironmentData> history() {
        return monitorUseCase.history();
    }

    public void save(EnvironmentData data) {
        monitorUseCase.save(data);
    }
}
