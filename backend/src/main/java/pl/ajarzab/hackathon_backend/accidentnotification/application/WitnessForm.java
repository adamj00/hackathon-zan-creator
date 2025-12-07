package pl.ajarzab.hackathon_backend.accidentnotification.application;

import lombok.Data;

@Data
public class WitnessForm {
    private String firstName;
    private String lastName;
    private AddressForm address;
    private String phoneNumber;
}
