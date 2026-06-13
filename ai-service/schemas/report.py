from pydantic import BaseModel


class ReportInput(BaseModel):
    hostel_code: str = "BLOCK-B"
    month: int | None = None
    year: int | None = None


class ReportSection(BaseModel):
    title: str
    content: str
    data: dict | None = None


class MonthlyReportResponse(BaseModel):
    report_sections: list[ReportSection]
    recommendations: list[str]
    reasoning_trace: list[dict]
