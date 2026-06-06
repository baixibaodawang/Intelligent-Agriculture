package com.agri.dto;

import com.agri.entity.EnvironmentData;

import java.util.List;

public class DashboardOverviewResponse {
    private EnvironmentData latestEnvironment;
    private int siteCount;
    private int deviceCount;
    private int onlineDeviceCount;
    private int unresolvedAlertCount;
    private int courseCount;
    private List<DashboardNavItem> actions;
    private List<DashboardNavItem> highlights;

    public EnvironmentData getLatestEnvironment() {
        return latestEnvironment;
    }

    public void setLatestEnvironment(EnvironmentData latestEnvironment) {
        this.latestEnvironment = latestEnvironment;
    }

    public int getSiteCount() {
        return siteCount;
    }

    public void setSiteCount(int siteCount) {
        this.siteCount = siteCount;
    }

    public int getDeviceCount() {
        return deviceCount;
    }

    public void setDeviceCount(int deviceCount) {
        this.deviceCount = deviceCount;
    }

    public int getOnlineDeviceCount() {
        return onlineDeviceCount;
    }

    public void setOnlineDeviceCount(int onlineDeviceCount) {
        this.onlineDeviceCount = onlineDeviceCount;
    }

    public int getUnresolvedAlertCount() {
        return unresolvedAlertCount;
    }

    public void setUnresolvedAlertCount(int unresolvedAlertCount) {
        this.unresolvedAlertCount = unresolvedAlertCount;
    }

    public int getCourseCount() {
        return courseCount;
    }

    public void setCourseCount(int courseCount) {
        this.courseCount = courseCount;
    }

    public List<DashboardNavItem> getActions() {
        return actions;
    }

    public void setActions(List<DashboardNavItem> actions) {
        this.actions = actions;
    }

    public List<DashboardNavItem> getHighlights() {
        return highlights;
    }

    public void setHighlights(List<DashboardNavItem> highlights) {
        this.highlights = highlights;
    }
}

