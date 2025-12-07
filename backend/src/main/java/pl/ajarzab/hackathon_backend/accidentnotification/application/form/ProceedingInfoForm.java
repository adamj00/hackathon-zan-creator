package pl.ajarzab.hackathon_backend.accidentnotification.application.form;

import lombok.Data;

@Data
public class ProceedingInfoForm {
    private String authorityType;
    private String authorityName;
    private AddressForm authorityAddress;
    private String caseNumber;
    private String status;
}
