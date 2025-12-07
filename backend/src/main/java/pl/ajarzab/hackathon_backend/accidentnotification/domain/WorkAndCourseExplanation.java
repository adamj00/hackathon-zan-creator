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
public class WorkAndCourseExplanation {
    @Column(length = 2000)
    private String activitiesBeforeAccident;

    @Column(length = 5000)
    private String sequenceOfEvents;

    @Column(length = 5000)
    private String circumstancesDescription;

    @Column(length = 5000)
    private String causeDescription;
}


