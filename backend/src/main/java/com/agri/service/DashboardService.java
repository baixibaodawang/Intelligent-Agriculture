package com.agri.service;

import com.agri.application.dashboard.DashboardUseCase;
import com.agri.dto.DashboardOverviewResponse;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {
    private final DashboardUseCase dashboardUseCase;

    public DashboardService(DashboardUseCase dashboardUseCase) {
        this.dashboardUseCase = dashboardUseCase;
    }

    public DashboardOverviewResponse overview() {
        return dashboardUseCase.overview();
    }
}
