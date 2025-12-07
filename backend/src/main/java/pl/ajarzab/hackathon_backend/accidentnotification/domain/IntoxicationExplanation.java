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
public class IntoxicationExplanation {
    private Boolean wasIntoxicated;
    private Boolean wasUnderInfluence;
    private Boolean wasTested;

    @Column(length = 500)
    private String whoTested;
}


