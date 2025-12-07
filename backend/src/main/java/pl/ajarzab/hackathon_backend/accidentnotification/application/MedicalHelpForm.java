package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.Data;

@Data
public class MedicalHelpForm {
    private boolean provided;
    private String facilityName;
    private AddressForm facilityAddress;
}
