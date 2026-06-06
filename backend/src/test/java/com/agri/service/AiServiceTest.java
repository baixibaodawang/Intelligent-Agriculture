package com.agri.service;

import com.agri.application.ai.AiUseCase;
import com.agri.domain.repository.QaRecordRepository;
import com.agri.dto.AiChatResponse;
import com.agri.entity.QaRecord;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockMultipartFile;

import java.util.Collections;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class AiServiceTest {
    @Test
    void rejectsBlankQuestionBeforeWritingRecord() {
        FakeQaRecordMapper mapper = new FakeQaRecordMapper();
        AiService service = new AiService(new AiUseCase(mapper));

        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> service.chat("   "));

        assertEquals("请输入农业问题", exception.getMessage());
        assertFalse(mapper.insertCalled);
    }

    @Test
    void rejectsTooLongQuestionBeforeWritingRecord() {
        FakeQaRecordMapper mapper = new FakeQaRecordMapper();
        AiService service = new AiService(new AiUseCase(mapper));
        StringBuilder question = new StringBuilder();
        for (int i = 0; i < 1001; i++) {
            question.append("农");
        }

        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> service.chat(question.toString()));

        assertEquals("农业问题不能超过1000个字符", exception.getMessage());
        assertFalse(mapper.insertCalled);
    }

    @Test
    void trimsQuestionBeforePersistingAndAnswering() {
        FakeQaRecordMapper mapper = new FakeQaRecordMapper();
        AiService service = new AiService(new AiUseCase(mapper));

        AiChatResponse response = service.chat("  番茄叶片发黄怎么办  ");

        assertTrue(mapper.insertCalled);
        assertEquals("番茄叶片发黄怎么办", mapper.lastRecord.getQuestion());
        assertTrue(response.getAnswer().contains("番茄叶片发黄怎么办"));
        assertFalse(response.getAnswer().contains("  番茄"));
    }

    @Test
    void rejectsEmptyRecognitionFile() {
        AiService service = new AiService(new AiUseCase(new FakeQaRecordMapper()));
        MockMultipartFile file = new MockMultipartFile("file", "leaf.jpg", "image/jpeg", new byte[0]);

        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class, () -> service.recognize(file));

        assertEquals("请上传需要识别的作物图片", exception.getMessage());
    }

    private static class FakeQaRecordMapper implements QaRecordRepository {
        private boolean insertCalled;
        private QaRecord lastRecord;

        @Override
        public List<QaRecord> recent() {
            return Collections.emptyList();
        }

        @Override
        public int insert(QaRecord record) {
            insertCalled = true;
            lastRecord = record;
            return 1;
        }
    }
}
