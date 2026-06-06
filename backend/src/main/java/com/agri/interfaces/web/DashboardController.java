package com.agri.interfaces.web;

import com.agri.application.dashboard.DashboardUseCase;
import com.agri.common.Result;
import com.agri.dto.DashboardOverviewResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final DashboardUseCase dashboardUseCase;

    public DashboardController(DashboardUseCase dashboardUseCase) {
        this.dashboardUseCase = dashboardUseCase;
    }

    @GetMapping("/overview")
    public Result<DashboardOverviewResponse> overview() {
        return Result.success(dashboardUseCase.overview());
    }
}
