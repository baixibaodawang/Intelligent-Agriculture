package com.agri.service;

import com.agri.application.alert.AlertUseCase;
import com.agri.entity.AlertEvent;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AlertService {
    private final AlertUseCase alertUseCase;

    public AlertService(AlertUseCase alertUseCase) {
        this.alertUseCase = alertUseCase;
    }

    public List<AlertEvent> recent() {
        return alertUseCase.recent();
    }

    public void resolve(Long id) {
        alertUseCase.resolve(id);
    }
}
