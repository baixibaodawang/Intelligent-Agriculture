package com.agri.service;

import com.agri.application.device.DeviceUseCase;
import com.agri.entity.Device;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class DeviceService {
    private final DeviceUseCase deviceUseCase;

    public DeviceService(DeviceUseCase deviceUseCase) {
        this.deviceUseCase = deviceUseCase;
    }

    public List<Device> list() {
        return deviceUseCase.list();
    }

    public Device create(Device device) {
        return deviceUseCase.create(device);
    }

    public void delete(Long id) {
        deviceUseCase.delete(id);
    }

    public Map<String, Object> sendCommand(Long id, String action) {
        return deviceUseCase.sendCommand(id, action);
    }
}
