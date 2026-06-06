package com.agri.infrastructure.persistence;

import com.agri.domain.repository.DeviceRepository;
import com.agri.entity.Device;
import com.agri.mapper.DeviceMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class MyBatisDeviceRepository implements DeviceRepository {
    private final DeviceMapper deviceMapper;

    public MyBatisDeviceRepository(DeviceMapper deviceMapper) {
        this.deviceMapper = deviceMapper;
    }

    public List<Device> list() {
        return deviceMapper.list();
    }

    public Device findById(Long id) {
        return deviceMapper.findById(id);
    }

    public int countAll() {
        return deviceMapper.countAll();
    }

    public int countOnline() {
        return deviceMapper.countOnline();
    }

    public int countSites() {
        return deviceMapper.countSites();
    }

    public int updateStatus(Long id, String status) {
        return deviceMapper.updateStatus(id, status);
    }

    public int insert(Device device) {
        return deviceMapper.insert(device);
    }

    public int deleteWithRelatedData(Long id) {
        deviceMapper.deleteAlertsByDeviceId(id);
        deviceMapper.deleteEnvironmentDataByDeviceId(id);
        return deviceMapper.delete(id);
    }
}
