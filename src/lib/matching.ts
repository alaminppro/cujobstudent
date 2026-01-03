export type StudentProfile = {
    skills: string[];
    availability: string[];
    university?: string;
};

export type JobListing = {
    id: string;
    title: string;
    category: string;
    skills_required: string[];
    type: string;
    location: string;
};

export function calculateMatchScore(student: StudentProfile, job: JobListing): number {
    let score = 0;

    // 1. Skill Matching (Weight: 60%)
    const matchedSkills = job.skills_required.filter(skill =>
        student.skills.some(s => s.toLowerCase().includes(skill.toLowerCase()))
    );
    const skillScore = matchedSkills.length > 0
        ? (matchedSkills.length / job.skills_required.length) * 60
        : 0;
    score += skillScore;

    // 2. Availability/Type Matching (Weight: 20%)
    const typeMatch = student.availability.some(a =>
        a.toLowerCase().includes(job.type.toLowerCase()) ||
        (job.type === 'SHIFT' && a === 'Shifts')
    );
    if (typeMatch) score += 20;

    // 3. Location/University Matching (Weight: 20%)
    if (student.university && job.location.toLowerCase().includes(student.university.toLowerCase())) {
        score += 20;
    } else if (job.location.toLowerCase().includes('remote')) {
        score += 15;
    }

    return Math.round(score);
}
