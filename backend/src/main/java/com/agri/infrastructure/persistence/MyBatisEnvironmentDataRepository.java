package com.agri.infrastructure.persistence;

import com.agri.domain.repository.EnvironmentDataRepository;
import com.agri.entity.EnvironmentData;
import com.agri.mapper.EnvironmentDataMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class MyBatisEnvironmentDataRepository implements EnvironmentDataRepository {
    private final EnvironmentDataMapper environmentDataMapper;

    public MyBatisEnvironmentDataRepository(EnvironmentDataMapper environmentDataMapper) {
        this.environmentDataMapper = environmentDataMapper;
    }

    public EnvironmentData latest() {
        return environmentDataMapper.latest();
    }

    public List<EnvironmentData> history() {
        return environmentDataMapper.history();
    }

    public int insert(EnvironmentData data) {
        return environmentDataMapper.insert(data);
    }
}
