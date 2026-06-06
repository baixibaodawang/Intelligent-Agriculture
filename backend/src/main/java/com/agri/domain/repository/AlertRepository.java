package com.agri.domain.repository;

import com.agri.entity.AlertEvent;

import java.util.List;

public interface AlertRepository {
    List<AlertEvent> recent();

    int countUnresolved();

    int insert(AlertEvent alertEvent);

    int resolve(Long id);
}
