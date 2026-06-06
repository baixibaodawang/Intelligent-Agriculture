package com.agri.domain.repository;

import com.agri.entity.QaRecord;

import java.util.List;

public interface QaRecordRepository {
    List<QaRecord> recent();

    int insert(QaRecord record);
}
