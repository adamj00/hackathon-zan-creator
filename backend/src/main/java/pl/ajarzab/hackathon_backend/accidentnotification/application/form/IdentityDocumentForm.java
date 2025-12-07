package pl.ajarzab.hackathon_backend.accidentnotification.application.form;

import lombok.Data;

@Data
public class IdentityDocumentForm {
    private String type;
    private String series;
    private String number;
}
