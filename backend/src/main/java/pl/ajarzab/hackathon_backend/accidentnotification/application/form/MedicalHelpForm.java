package pl.ajarzab.hackathon_backend.accidentnotification.application.form;

import lombok.Data;
import pl.ajarzab.hackathon_backend.accidentnotification.application.AddressForm;

@Data
public class MedicalHelpForm {
    private boolean provided;
    private String facilityName;
    private AddressForm facilityAddress;
}
