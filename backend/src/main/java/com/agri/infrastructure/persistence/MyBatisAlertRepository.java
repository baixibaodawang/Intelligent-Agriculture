package com.agri.infrastructure.persistence;

import com.agri.domain.repository.AlertRepository;
import com.agri.entity.AlertEvent;
import com.agri.mapper.AlertMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class MyBatisAlertRepository implements AlertRepository {
    private final AlertMapper alertMapper;

    public MyBatisAlertRepository(AlertMapper alertMapper) {
        this.alertMapper = alertMapper;
    }

    public List<AlertEvent> recent() {
        return alertMapper.recent();
    }

    public int countUnresolved() {
        return alertMapper.countUnresolved();
    }

    public int insert(AlertEvent alertEvent) {
        return alertMapper.insert(alertEvent);
    }

    public int resolve(Long id) {
        return alertMapper.resolve(id);
    }
}
