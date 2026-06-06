package com.agri.interfaces.web;

import com.agri.application.alert.AlertUseCase;
import com.agri.common.Result;
import com.agri.entity.AlertEvent;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/alerts")
public class AlertController {
    private final AlertUseCase alertUseCase;

    public AlertController(AlertUseCase alertUseCase) {
        this.alertUseCase = alertUseCase;
    }

    @GetMapping
    public Result<List<AlertEvent>> recent() {
        return Result.success(alertUseCase.recent());
    }

    @PostMapping("/{id}/resolve")
    public Result<String> resolve(@PathVariable Long id) {
        alertUseCase.resolve(id);
        return Result.success("告警已处理");
    }
}
