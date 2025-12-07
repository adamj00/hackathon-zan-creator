package pl.ajarzab.hackathon_backend.accidentnotification.application.form;

import lombok.Data;

@Data
public class CorrespondenceAddressForm {
    private String type;
    private AddressForm standardAddress;
    private String posteRestanteOfficeName;
    private String poBoxNumber;
}
