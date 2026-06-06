package com.agri.infrastructure.persistence;

import com.agri.domain.repository.QaRecordRepository;
import com.agri.entity.QaRecord;
import com.agri.mapper.QaRecordMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class MyBatisQaRecordRepository implements QaRecordRepository {
    private final QaRecordMapper qaRecordMapper;

    public MyBatisQaRecordRepository(QaRecordMapper qaRecordMapper) {
        this.qaRecordMapper = qaRecordMapper;
    }

    public List<QaRecord> recent() {
        return qaRecordMapper.recent();
    }

    public int insert(QaRecord record) {
        return qaRecordMapper.insert(record);
    }
}
