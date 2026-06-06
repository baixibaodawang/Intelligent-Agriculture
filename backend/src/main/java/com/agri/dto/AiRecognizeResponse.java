package com.agri.dto;

public class AiRecognizeResponse {
    private String crop;
    private String disease;
    private String confidence;
    private String suggestion;

    public AiRecognizeResponse() {
    }

    public AiRecognizeResponse(String crop, String disease, String confidence, String suggestion) {
        this.crop = crop;
        this.disease = disease;
        this.confidence = confidence;
        this.suggestion = suggestion;
    }

    public String getCrop() {
        return crop;
    }

    public void setCrop(String crop) {
        this.crop = crop;
    }

    public String getDisease() {
        return disease;
    }

    public void setDisease(String disease) {
        this.disease = disease;
    }

    public String getConfidence() {
        return confidence;
    }

    public void setConfidence(String confidence) {
        this.confidence = confidence;
    }

    public String getSuggestion() {
        return suggestion;
    }

    public void setSuggestion(String suggestion) {
        this.suggestion = suggestion;
    }
}

