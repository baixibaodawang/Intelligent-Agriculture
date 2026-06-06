package com.agri.domain.repository;

import com.agri.entity.EnvironmentData;

import java.util.List;

public interface EnvironmentDataRepository {
    EnvironmentData latest();

    List<EnvironmentData> history();

    int insert(EnvironmentData data);
}
