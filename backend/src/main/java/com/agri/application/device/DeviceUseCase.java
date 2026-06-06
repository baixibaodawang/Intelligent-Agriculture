package com.agri.application.device;

import com.agri.config.CacheConfig;
import com.agri.domain.repository.DeviceRepository;
import com.agri.entity.Device;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class DeviceUseCase {
    private final DeviceRepository deviceRepository;

    public DeviceUseCase(DeviceRepository deviceRepository) {
        this.deviceRepository = deviceRepository;
    }

    @Cacheable(value = CacheConfig.DEVICE_LIST)
    public List<Device> list() {
        return deviceRepository.list();
    }

    @CacheEvict(value = {
            CacheConfig.DEVICE_LIST,
            CacheConfig.DASHBOARD_OVERVIEW,
            CacheConfig.MONITOR_HISTORY,
            CacheConfig.ALERT_LIST
    }, allEntries = true)
    public Device create(Device device) {
        if (device == null) {
            throw new IllegalArgumentException("设备信息不能为空");
        }
        if (isBlank(device.getDeviceName())) {
            throw new IllegalArgumentException("设备名称不能为空");
        }

        if (device.getSiteId() == null) {
            device.setSiteId(1L);
        }
        if (isBlank(device.getDeviceCode())) {
            device.setDeviceCode("DEV-" + System.currentTimeMillis());
        }
        if (isBlank(device.getDeviceType())) {
            device.setDeviceType("SENSOR");
        }
        if (isBlank(device.getAreaName())) {
            device.setAreaName("未设置区域");
        }
        if (isBlank(device.getStatus())) {
            device.setStatus("ONLINE");
        }
        if (device.getBatteryLevel() == null) {
            device.setBatteryLevel(100);
        }
        if (device.getBatteryLevel() < 0 || device.getBatteryLevel() > 100) {
            throw new IllegalArgumentException("设备电量必须在 0-100 之间");
        }

        deviceRepository.insert(device);
        return device;
    }

    @CacheEvict(value = {
            CacheConfig.DEVICE_LIST,
            CacheConfig.DASHBOARD_OVERVIEW,
            CacheConfig.MONITOR_HISTORY,
            CacheConfig.ALERT_LIST
    }, allEntries = true)
    public void delete(Long id) {
        if (id == null) {
            throw new IllegalArgumentException("设备ID不能为空");
        }
        Device device = deviceRepository.findById(id);
        if (device == null) {
            throw new IllegalArgumentException("设备不存在");
        }
        deviceRepository.deleteWithRelatedData(id);
    }

    @CacheEvict(value = {CacheConfig.DEVICE_LIST, CacheConfig.DASHBOARD_OVERVIEW}, allEntries = true)
    public Map<String, Object> sendCommand(Long id, String action) {
        Device device = deviceRepository.findById(id);
        if (device == null) {
            throw new IllegalArgumentException("设备不存在");
        }

        // 设备控制占位：生产环境可在这里调用 IoT 指令下发端口。
        Map<String, Object> result = new HashMap<String, Object>();
        result.put("deviceId", id);
        result.put("deviceName", device.getDeviceName());
        result.put("action", action);
        result.put("status", "ACCEPTED");
        return result;
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
