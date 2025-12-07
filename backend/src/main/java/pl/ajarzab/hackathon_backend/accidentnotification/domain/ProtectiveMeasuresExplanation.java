package pl.ajarzab.hackathon_backend.accidentnotification.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Embeddable
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProtectiveMeasuresExplanation {
    private Boolean usedProtectiveMeasures;

    @Column(length = 2000)
    private String protectiveMeasures; // lista jako string lub JSON

    private Boolean protectiveMeasuresFunctional;
}

