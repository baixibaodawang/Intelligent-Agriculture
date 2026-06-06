package com.agri.interfaces.web;

import com.agri.application.monitor.MonitorUseCase;
import com.agri.common.Result;
import com.agri.entity.EnvironmentData;
import com.agri.realtime.SseEmitterRegistry;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.util.List;

@RestController
@RequestMapping("/api/monitor")
public class MonitorController {
    private final MonitorUseCase monitorUseCase;
    private final SseEmitterRegistry emitterRegistry;

    public MonitorController(MonitorUseCase monitorUseCase, SseEmitterRegistry emitterRegistry) {
        this.monitorUseCase = monitorUseCase;
        this.emitterRegistry = emitterRegistry;
    }

    @GetMapping("/latest")
    public Result<EnvironmentData> latest() {
        return Result.success(monitorUseCase.latest());
    }

    @GetMapping("/history")
    public Result<List<EnvironmentData>> history() {
        return Result.success(monitorUseCase.history());
    }

    @GetMapping("/stream")
    public SseEmitter stream() {
        return emitterRegistry.createEmitter();
    }

    @PostMapping("/control")
    public Result<String> control(@RequestParam String device, @RequestParam String action) {
        return Result.success("已接收控制指令：" + device + " - " + action);
    }
}
