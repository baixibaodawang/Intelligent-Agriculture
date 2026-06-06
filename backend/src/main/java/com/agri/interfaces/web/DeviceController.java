package com.agri.interfaces.web;

import com.agri.application.device.DeviceUseCase;
import com.agri.common.Result;
import com.agri.entity.Device;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/devices")
public class DeviceController {
    private final DeviceUseCase deviceUseCase;

    public DeviceController(DeviceUseCase deviceUseCase) {
        this.deviceUseCase = deviceUseCase;
    }

    @GetMapping
    public Result<List<Device>> list() {
        return Result.success(deviceUseCase.list());
    }

    @PostMapping
    public Result<Device> create(@RequestBody Device device) {
        return Result.success(deviceUseCase.create(device));
    }

    @DeleteMapping("/{id}")
    public Result<String> delete(@PathVariable Long id) {
        deviceUseCase.delete(id);
        return Result.success("删除成功");
    }

    @PostMapping("/{id}/command")
    public Result<Map<String, Object>> command(@PathVariable Long id, @RequestParam String action) {
        return Result.success(deviceUseCase.sendCommand(id, action));
    }
}
