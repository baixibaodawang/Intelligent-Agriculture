package com.agri.domain.repository;

import com.agri.entity.Device;

import java.util.List;

public interface DeviceRepository {
    List<Device> list();

    Device findById(Long id);

    int countAll();

    int countOnline();

    int countSites();

    int updateStatus(Long id, String status);

    int insert(Device device);

    int deleteWithRelatedData(Long id);
}
