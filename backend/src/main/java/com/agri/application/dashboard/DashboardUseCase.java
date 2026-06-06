package com.agri.application.dashboard;

import com.agri.application.monitor.MonitorUseCase;
import com.agri.config.CacheConfig;
import com.agri.domain.repository.AlertRepository;
import com.agri.domain.repository.CourseRepository;
import com.agri.domain.repository.DeviceRepository;
import com.agri.dto.DashboardNavItem;
import com.agri.dto.DashboardOverviewResponse;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class DashboardUseCase {
    private final MonitorUseCase monitorUseCase;
    private final DeviceRepository deviceRepository;
    private final AlertRepository alertRepository;
    private final CourseRepository courseRepository;

    public DashboardUseCase(MonitorUseCase monitorUseCase, DeviceRepository deviceRepository, AlertRepository alertRepository, CourseRepository courseRepository) {
        this.monitorUseCase = monitorUseCase;
        this.deviceRepository = deviceRepository;
        this.alertRepository = alertRepository;
        this.courseRepository = courseRepository;
    }

    @Cacheable(value = CacheConfig.DASHBOARD_OVERVIEW)
    public DashboardOverviewResponse overview() {
        DashboardOverviewResponse response = new DashboardOverviewResponse();
        response.setLatestEnvironment(monitorUseCase.latest());
        response.setSiteCount(deviceRepository.countSites());
        response.setDeviceCount(deviceRepository.countAll());
        response.setOnlineDeviceCount(deviceRepository.countOnline());
        response.setUnresolvedAlertCount(alertRepository.countUnresolved());
        response.setCourseCount(courseRepository.countAll());
        response.setActions(buildActions());
        response.setHighlights(buildHighlights());
        return response;
    }

    private List<DashboardNavItem> buildActions() {
        List<DashboardNavItem> actions = new ArrayList<DashboardNavItem>();
        actions.add(new DashboardNavItem("智慧监测", "/monitor", "查看温室与示范田实时环境数据"));
        actions.add(new DashboardNavItem("AI 农技助手", "/aiHelper", "上传作物图片或输入问题获取模拟建议"));
        actions.add(new DashboardNavItem("科普课程", "/course", "进入分学段农业科技课程中心"));
        return actions;
    }

    private List<DashboardNavItem> buildHighlights() {
        List<DashboardNavItem> highlights = new ArrayList<DashboardNavItem>();
        highlights.add(new DashboardNavItem("技术落地", "IoT", "预留 MQTT、SSE 和设备控制闭环"));
        highlights.add(new DashboardNavItem("科普育人", "Course", "课程、章节、实践活动独立建模"));
        highlights.add(new DashboardNavItem("乡村振兴", "PublicGood", "面向校园和乡村示范田双场景复制"));
        return highlights;
    }
}
