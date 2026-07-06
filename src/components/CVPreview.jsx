export default function CVPreview({ data }){
    return (
        <div className="cv-paper">
            {/* header */}
            <div className="cv-header">
                <h1>{data.general.name || "NAMA ANDA"}</h1>
                <p>{data.general.email} | {data.general.phone}</p>
            </div>

            <hr />

            {/* education */}
            <div className="cv-section">
                <h3>Education</h3>
                <h4>{data.education.schoolName || "Nama Sekolah / Universitas"}</h4>
                <p>{data.education.titleOfStudy} {data.education.dateStart}-{data.education.dateEnd}</p>
            </div>

            {/* Experience */}
            <div className="cv-section" >
                <h3>Experience</h3>
                <h4>{data.experience.companyName}</h4>
                <p><em>{data.experience.positionTitle}</em> {data.experience.dateFrom}{data.experience.dateUntil}</p>
                <p>{data.experience.mainResponsibilities}</p>
            </div>
        </div>
    )
}