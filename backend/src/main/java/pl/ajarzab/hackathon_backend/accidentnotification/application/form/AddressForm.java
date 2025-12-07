package pl.ajarzab.hackathon_backend.accidentnotification.application.form;

import lombok.Data;

@Data
public class AddressForm {
    private String street;
    private String buildingNumber;
    private String apartmentNumber;
    private String postalCode;
    private String city;
    private String country;
}
