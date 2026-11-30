import React from "react";
import "./studentdashboard.css";
import logo from "../../../public/logo.png";
import { useState } from "react";

const StudentLayout = () => {
  const [page, setPage] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (target) => {
    setPage(target);
    setMenuOpen(false);
  };

  return (
    <div className="portal_grid_shell">
      <header className="portal_header">
        <div className="portal_header_left">
          <button
            type="button"
            className="portal_hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <h1>{page}</h1>
        </div>
      </header>

      {menuOpen && (
        <div className="portal_backdrop" onClick={() => setMenuOpen(false)} />
      )}

      <aside className={`portal_sidebar ${menuOpen ? "open" : ""}`}>
        <div className="portal_left_bar">
          <img src={logo} alt="Logo" />
          <button
            onClick={() => handleNav("Dashboard")}
            className={`portal_grid_button ${page === "Dashboard" ? "active" : ""}`}
          >
            {" "}
            Dashboard
          </button>
          <button
            onClick={() => handleNav("Courses")}
            className={`portal_grid_button ${page === "Courses" ? "active" : ""}`}
          >
            Courses
          </button>
          <button
            onClick={() => handleNav("Billing")}
            className={`portal_grid_button ${page === "Billing" ? "active" : ""}`}
          >
            Billing
          </button>
          <button
            onClick={() => handleNav("Examination")}
            className={`portal_grid_button ${page === "Examination" ? "active" : ""}`}
          >
            Examination
          </button>
          <button
            onClick={() => handleNav("Certificate")}
            className={`portal_grid_button ${page === "Certificate" ? "active" : ""}`}
          >
            Certificate
          </button>
        </div>
      </aside>

      <main className="portal_main">
        {page === "Dashboard" && (
          <div>
            <div className="portal_welcome">
              <h1>Welcome Back Student!</h1>
              <div className="course_transcript">
                <button>Course</button>
                <button>View Transcript</button>
              </div>
            </div>
            <div className="portal_grid">
              <div>
                <div className="portal_grid_header">
                  <div>Current GDPA</div>
                  <div>logo</div>
                </div>
                <div className="portal_grid_value">0.00</div>
                <div className="portal_grid_buttom">Academic Year: 2020</div>
              </div>
              <div>
                <div className="portal_grid_header">
                  <div>Attendance</div>
                  <div>logo</div>
                </div>
                <div className="portal_grid_value">0%</div>
                <div className="portal_grid_buttom">Total attendance: 0</div>
              </div>
              <div>
                <div className="portal_grid_header">
                  <div>Fee clearance Status</div>
                  <div>logo</div>
                </div>
                <div className="portal_grid_fee">
                  <div>Admission Fee</div>
                  <div>School Fee</div>
                </div>
              </div>
            </div>
            <div className="portal_table_grid">
              <div>
                <table>
                  <tr>
                    <th>lorem</th>
                    <th>ipsum</th>
                    <th>dolor</th>
                  </tr>
                  <tr>
                    <td>lorem</td>
                    <td>ipsum</td>
                    <td>dolor</td>
                  </tr>
                  <tr>
                    <td>lorem</td>
                    <td>ipsum</td>
                    <td>dolor</td>
                  </tr>
                </table>
              </div>
              <div>
                {" "}
                <table>
                  <tr>
                    <th>lorem</th>
                    <th>ipsum</th>
                  </tr>
                  <tr>
                    <td>lorem</td>
                    <td>ipsum</td>
                  </tr>
                  <tr>
                    <td>lorem</td>
                    <td>ipsum</td>
                  </tr>
                </table>
              </div>
            </div>
          </div>
        )}
        {page === "Courses" && (
          <div className="portal_course_grid">
            <div className="portal_course_grid_left">
              <div className="course_select_card active">
                <div className="course_card_top">
                  <span className="course_code">CSC 301</span>
                  <span className="course_att_pill">92%</span>
                </div>
                <p className="course_card_title">
                  Data Structures & Algorithms
                </p>
                <div className="course_card_bottom">
                  <span className="course_att_label">Attendance: 18/20</span>
                  <span className="badge-paid">A / PASSED</span>
                </div>
              </div>

              <div className="course_select_card">
                <div className="course_card_top">
                  <span className="course_code">CSC 302</span>
                  <span className="course_att_pill">88%</span>
                </div>
                <p className="course_card_title">
                  Introduction to Artificial Intelligence
                </p>
                <div className="course_card_bottom">
                  <span className="course_att_label">Attendance: 14/16</span>
                  <span className="badge-pending">Pending Exam</span>
                </div>
              </div>

              <div className="course_select_card">
                <div className="course_card_top">
                  <span className="course_code">MTH 201</span>
                  <span className="course_att_pill">95%</span>
                </div>
                <p className="course_card_title">Linear Algebra & Calculus</p>
                <div className="course_card_bottom">
                  <span className="course_att_label">Attendance: 19/20</span>
                  <span className="badge-pending">Pending Exam</span>
                </div>
              </div>
            </div>
            <div className="portal_course_grid_right">
              <div className="course_hero_banner">
                <div className="course_hero_info">
                  <h2>CSC 301 - Data Structures & Algorithms</h2>
                  <p>Lecturer: Dr. Amien Schnser &bull; 3 Credit Units</p>
                </div>

                <div className="course_hero_actions">
                  <span className="next_lecture_tag">
                    Next Lecture: Thursday, 10:00 AM (Hall B)
                  </span>
                  <button type="button" className="btn_mark_attendance">
                    Mark Today&apos;s Attendance
                  </button>
                  <span className="attendance_marked_pill">
                    Attendance Marked for Today &#10003;
                  </span>
                </div>
              </div>
              <div className="course_detail_split">
                <div className="course_detail_main">
                  <div className="course_stats_row">
                    <div className="course_stat_box">
                      <span className="stat_label">Total Classes</span>
                      <div className="stat_value">37</div>
                    </div>

                    <div className="course_stat_box">
                      <span className="stat_label">Total Attendance</span>
                      <div className="stat_value">82%</div>
                    </div>
                  </div>

                  <div className="course_materials_card">
                    <h3>Course Materials</h3>

                    <div className="material_item">
                      <div className="material_info">
                        <span className="material_badge pdf">PDF</span>
                        <span>Week 1: Introduction & Big-O Notation</span>
                      </div>
                      <button type="button" className="btn-primary">
                        OPEN
                      </button>
                    </div>

                    <div className="material_item">
                      <div className="material_info">
                        <span className="material_badge video">VIDEO</span>
                        <span>Video Lecture: Stacks & Queues</span>
                      </div>
                      <button type="button" className="btn-primary">
                        WATCH
                      </button>
                    </div>
                  </div>
                </div>

                <div className="course_result_card">
                  <h3>Result & Exam Status</h3>

                  <div className="result_metrics_grid">
                    <div className="result_metric_col">
                      <span className="stat_label">Score</span>
                      <div className="result_big_num">41 / 50</div>
                      <div className="result_percent_ring">82%</div>
                    </div>

                    <div className="result_metric_col">
                      <span className="stat_label">Grade</span>
                      <div className="result_big_num">A</div>
                      <span className="badge-paid">PASSED</span>
                    </div>
                  </div>

                  <p className="result_note">
                    CBT assessment completed. Score has been recorded toward
                    your semester GPA.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {page === "Billing" && (
          <div className="billing_page">
            <div className="billing_summary">
              <div className="billing_stat">
                <span className="stat_label">Total Billed</span>
                <div className="billing_stat_value">$1,000.00</div>
              </div>
              <div className="billing_stat">
                <span className="stat_label">Total Paid</span>
                <div className="billing_stat_value text-success">$500.00</div>
              </div>
              <div className="billing_stat">
                <span className="stat_label">Outstanding</span>
                <div className="billing_stat_value text-danger">$500.00</div>
              </div>
            </div>

            <div className="billing_columns">
              <div className="billing_card">
                <div className="billing_card_head">
                  <h2>Fee Breakdown</h2>
                  <span className="billing_term">2023 / 2024</span>
                </div>

                <div className="fee_row">
                  <div className="fee_row_left">
                    <span className="fee_icon"></span>
                    <div>
                      <div className="fee_name">Admission Fee</div>
                      <div className="fee_desc">One-time admission charge</div>
                    </div>
                  </div>
                  <div className="fee_row_right">
                    <div className="fee_amount">$500.00</div>
                    <span className="fee_status">Paid ✓</span>
                  </div>
                </div>

                <div className="fee_row">
                  <div className="fee_row_left">
                    <span className="fee_icon"></span>
                    <div>
                      <div className="fee_name">School Fee</div>
                      <div className="fee_desc">
                        Tuition for current semester
                      </div>
                    </div>
                  </div>
                  <div className="fee_row_right">
                    <div className="fee_amount">$500.00</div>
                    <span className="fee_status_unpaid">Unpaid</span>
                  </div>
                </div>
              </div>

              <div className="billing_pay_card">
                <div className="billing_pay_header">
                  <span className="stat_label">Outstanding Balance</span>
                  <div className="billing_pay_amount">$500.00</div>
                </div>
                <button type="button" className="billing_pay_btn">
                  Pay Now
                </button>
                <p className="billing_pay_note">
                  Secure payment via card or bank transfer
                </p>
              </div>
            </div>

            <div className="billing_card">
              <div className="billing_card_head">
                <h2>Payment History</h2>
              </div>
              <div className="billing_history">
                <div className="billing_history_row billing_history_head">
                  <span>Payment Type</span>
                  <span>Amount</span>
                  <span>Date</span>
                  <span>Status</span>
                </div>
                <div className="billing_history_row">
                  <span>School Fee</span>
                  <span>$500.00</span>
                  <span>2023-10-01</span>
                  <span className="fee_status">Paid</span>
                </div>
                <div className="billing_history_row">
                  <span>Admission Fee</span>
                  <span>$500.00</span>
                  <span>2023-09-15</span>
                  <span className="fee_status">Paid</span>
                </div>
              </div>
            </div>
          </div>
        )}
        {page === "Examination" && (
          <div className="Examination_grid">
            <div className="exam">
              <div className="course_title">CS.101</div>
              <div className="exam_question">
                <p>Question 1</p>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Assumenda ipsum delectus corrupti quo ?
                </p>
              </div>
              <div className="exam_answer">
                <div>
                  <span>A :</span>
                  <span>Lorem.</span>
                </div>
                <div>
                  <span>B :</span>
                  <span>ipsum.</span>
                </div>
                <div>
                  <span>C :</span>
                  <span>dolor.</span>
                </div>
                <div>
                  <span>D :</span>
                  <span>sit.</span>
                </div>
              </div>
              <div className="pre_next_btn">
                <button>←previous</button>
                <button>Next→</button>
              </div>
            </div>
            <div className="countdown">
              {" "}
              <div>0.00</div> <sub>left</sub>{" "}
            </div>
            <div className="question">
              <span> 1</span>
              <span> 2</span>
              <span>3</span>
              <span>4</span>
              <span>5</span>
              <span>6</span>
              <span>7</span>
              <span>8</span>
              <span>9</span>
              <span>10</span>
              <span>1</span>
              <span>2</span>
              <span>3</span>
              <span>4</span>
              <span>5</span>
              <span>6</span>
              <span>7</span>
              <span>8</span>
              <span>9</span>
              <span>10</span>
            </div>
          </div>
        )}
        {page === "Certificate" && (
          <div className="portal_certificate">
            <div className="certificate_header">
              <h1>Academic Certificates</h1>
              <p>View and download your official academic certificates.</p>
            </div>

            <div className="certificate_card">
              <div className="certificate_badge">.</div>
              <div className="certificate_info">
                <span className="certificate_label">Degree Certificate</span>
                <h2>Bachelor of Science in Computer Science</h2>
                <p>Issued June 2024 &bull; First Class Honors</p>
                <span className="badge-paid">Verified</span>
              </div>
              <button type="button" className="certificate_download">
                Download PDF
              </button>
            </div>

            <div className="certificate_card">
              <div className="certificate_badge">.</div>
              <div className="certificate_info">
                <span className="certificate_label">Course Completion</span>
                <h2>Data Structures &amp; Algorithms (CSC 301)</h2>
                <p>Completed May 2024 &bull; Grade A</p>
                <span className="badge-paid">Verified</span>
              </div>
              <button type="button" className="certificate_download">
                Download PDF
              </button>
            </div>

            <div className="certificate_card">
              <div className="certificate_badge">.</div>
              <div className="certificate_info">
                <span className="certificate_label">Transcript</span>
                <h2>Official Academic Transcript</h2>
                <p>Academic Year 2023 / 2024</p>
                <span className="badge-pending">Request Pending</span>
              </div>
              <button type="button" className="certificate_download">
                Request
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default StudentLayout;
