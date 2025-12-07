package pl.ajarzab.hackathon_backend.accidentnotification.application.form;

import lombok.Data;
import pl.ajarzab.hackathon_backend.accidentnotification.application.AddressForm;

@Data
public class WitnessForm {
    private String firstName;
    private String lastName;
    private AddressForm address;
    private String phoneNumber;
}
