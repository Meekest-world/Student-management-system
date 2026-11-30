import { memo, useState } from "react";
import "./admindashboard.css";
import logo from "../../../public/logo.png";

const AdminDashboard = () => {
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
            onClick={() => handleNav("Admission")}
            className={`portal_grid_button ${page === "Admission" ? "active" : ""}`}
          >
            Admission
          </button>
          <button
            onClick={() => handleNav("Payment")}
            className={`portal_grid_button ${page === "Payment" ? "active" : ""}`}
          >
            Payment
          </button>
          <button
            onClick={() => handleNav("Academic")}
            className={`portal_grid_button ${page === "Academic" ? "active" : ""}`}
          >
            Academic
          </button>
          <button
            onClick={() => handleNav("Course Materials")}
            className={`portal_grid_button ${page === "Course Materials" ? "active" : ""}`}
          >
            Course Materials
          </button>
          <button
            onClick={() => handleNav("Student Directory")}
            className={`portal_grid_button ${page === "Student Directory" ? "active" : ""}`}
          >
            Student Directory
          </button>
          <button
            onClick={() => handleNav("Announcement")}
            className={`portal_grid_button ${page === "Announcement" ? "active" : ""}`}
          >
            Announcement
          </button>
        </div>
      </aside>

      <main className="portal_main">
        {page === "Dashboard" && (
          <div>
            <div className="admin_overview_wrapper">
              {/* Row 1: 4-Column Metric Summary Grid */}
              <div className="admin_metrics_grid">
                <div className="admin_metric_card">
                  <div className="metric_card_top">
                    <span>Pending Applications</span>
                    <span className="badge-pending">Action Needed</span>
                  </div>
                  <div className="metric_card_val">14</div>
                  <div className="metric_card_sub">
                    8 meet UTME &amp; O-Level cutoff
                  </div>
                </div>

                <div className="admin_metric_card">
                  <div className="metric_card_top">
                    <span>Unverified Receipts</span>
                    <span className="badge-unpaid">Queue</span>
                  </div>
                  <div className="metric_card_val">6</div>
                  <div className="metric_card_sub">
                    4 Gate 1 &bull; 2 Gate 2
                  </div>
                </div>

                <div className="admin_metric_card">
                  <div className="metric_card_top">
                    <span>Admitted Students</span>
                    <span className="badge-paid">Active</span>
                  </div>
                  <div className="metric_card_val">320</div>
                  <div className="metric_card_sub">Across 3 Faculties</div>
                </div>

                <div className="admin_metric_card">
                  <div className="metric_card_top">
                    <span>Active Courses</span>
                    <span className="badge-paid">Live</span>
                  </div>
                  <div className="metric_card_val">18</div>
                  <div className="metric_card_sub">
                    2026/2027 First Semester
                  </div>
                </div>
              </div>

              {/* Row 2: Priority Action Queues (1.6fr Admissions + 1fr Payments) */}
              <div className="admin_queues_split">
                {/* Left Card: Recent Admissions Approval Queue */}
                <div className="admin_queue_card">
                  <div className="queue_card_header">
                    <h3>Admissions Approval Queue</h3>
                    <button
                      onClick={() => handleNav("Admission")}
                      className="btn-secondary"
                    >
                      View All &rarr;
                    </button>
                  </div>

                  <table className="overview_mini_table">
                    <thead>
                      <tr>
                        <th>Applicant Name</th>
                        <th>Program</th>
                        <th>UTME</th>
                        <th>Eligibility</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>Joshua Adebayo</strong>
                        </td>
                        <td>B.Sc. Computer Science</td>
                        <td>278</td>
                        <td>
                          <span className="badge-paid">Eligible</span>
                        </td>
                        <td className="action_cell">
                          <button type="button" className="btn-primary">
                            Approve
                          </button>
                          <button type="button" className="btn-danger">
                            Decline
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Zainab Bello</strong>
                        </td>
                        <td>MBBS Medicine &amp; Surgery</td>
                        <td>264</td>
                        <td>
                          <span className="badge-paid">Eligible</span>
                        </td>
                        <td className="action_cell">
                          <button type="button" className="btn-primary">
                            Approve
                          </button>
                          <button type="button" className="btn-danger">
                            Decline
                          </button>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <strong>Chinedu Okafor</strong>
                        </td>
                        <td>B.Sc. Accounting</td>
                        <td>185</td>
                        <td>
                          <span className="badge-unpaid">Below Cutoff</span>
                        </td>
                        <td className="action_cell">
                          <button type="button" className="btn-primary">
                            Approve
                          </button>
                          <button type="button" className="btn-danger">
                            Decline
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Right Card: Pending Fee Receipts */}
                <div className="admin_queue_card">
                  <div className="queue_card_header">
                    <h3>Pending Fee Receipts</h3>
                    <button
                      onClick={() => handleNav("Payment")}
                      className="btn-secondary"
                    >
                      All Receipts &rarr;
                    </button>
                  </div>

                  <div className="receipt_queue_list">
                    <div className="receipt_queue_item">
                      <div>
                        <strong>Joshua Adebayo</strong>
                        <p className="receipt_meta">
                          Gate 1: Admission Fee &bull; ₦15,000
                        </p>
                      </div>
                      <button type="button" className="btn-primary">
                        Verify
                      </button>
                    </div>

                    <div className="receipt_queue_item">
                      <div>
                        <strong>Zainab Bello</strong>
                        <p className="receipt_meta">
                          Gate 2: School Fee &bull; ₦85,000
                        </p>
                      </div>
                      <button type="button" className="btn-primary">
                        Verify
                      </button>
                    </div>

                    <div className="receipt_queue_item">
                      <div>
                        <strong>Amina Yusuf</strong>
                        <p className="receipt_meta">
                          Gate 1: Admission Fee &bull; ₦15,000
                        </p>
                      </div>
                      <button type="button" className="btn-primary">
                        Verify
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {page === "Admission" && (
          <div>
            <div className="search_sort_filter_panel">
              <input type="search" placeholder="Search..." />
              <div>
                <button>All</button>
                <button>Pending</button>
                <button>Unverivied</button>
                <button>Admitted</button>
              </div>

              <select name="" id="">
                <option>Sort By | Newest</option>
                <option>Sort By | Oldest</option>
                <option>Sort By | A/Z</option>
              </select>
            </div>
            <div className="admission_table_overview">
              <table>
                <tr>
                  <th>Applicant Name</th>
                  <th>program</th>
                  <th>UTME Score</th>
                  <th>O-level result</th>
                  <th>System Eligibility</th>
                  <th>Action</th>
                </tr>
                <tr>
                  <td>lorem</td>
                  <td>ipsum</td>
                  <td>dolor</td>
                  <td>sit</td>
                  <td>amet</td>
                  <td>
                    <div>
                      <button>Approve</button>
                      <button>Decline</button>
                    </div>
                  </td>
                </tr>
              </table>
            </div>
          </div>
        )}

        {page === "Payment" && (
          <div>
            <div>
              <div className="search_sort_filter_panel">
                <input type="search" placeholder="Search..." />
                <div>
                  <button>All</button>
                  <button>Unverivied</button>
                  <button>Verivied</button>
                  <button>Admission Fee</button>
                  <button>School Fee</button>
                </div>
              </div>
              <div className="admission_table_overview">
                <table>
                  <tr>
                    <th>Applicant Name</th>
                    <th>Payment type</th>
                    <th>Amount</th>
                    <th>Reference no</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                  <tr>
                    <td>lorem</td>
                    <td>ipsum</td>
                    <td>dolor</td>
                    <td>sit</td>
                    <td>amet</td>
                    <td>
                      <button>Verify</button>
                    </td>
                  </tr>
                </table>
              </div>
            </div>
          </div>
        )}
        {page === "Academic" && (
          <div className="academic_grid">
            {/* Top-Left Card: Add Exam Question Form */}
            <div className="question_input">
              <h3>Add Exam Question</h3>

              <div className="academic_form_group">
                <label>Select Program</label>
                <select className="form-input">
                  <option value="CSC 301">
                    CSC 301 - Data Structures & Algorithms
                  </option>
                  <option value="CSC 302">CSC 302 - Introduction to AI</option>
                  <option value="CSC 303">CSC 303 - Database Systems</option>
                </select>
                <label>Select Course</label>
                <select className="form-input">
                  <option value="CSC 301">
                    CSC 301 - Data Structures & Algorithms
                  </option>
                  <option value="CSC 302">CSC 302 - Introduction to AI</option>
                  <option value="CSC 303">CSC 303 - Database Systems</option>
                </select>
                <label>Select semester</label>
                <select className="form-input">
                  <option value="CSC 301">
                    CSC 301 - Data Structures & Algorithms
                  </option>
                  <option value="CSC 302">CSC 302 - Introduction to AI</option>
                  <option value="CSC 303">CSC 303 - Database Systems</option>
                </select>
              </div>

              <div className="academic_form_group">
                <label>Question Text</label>
                <textarea
                  rows="3"
                  className="form-input"
                  placeholder="Type the multiple-choice question here..."
                />
              </div>

              <div className="options_input_grid">
                <div className="academic_form_group">
                  <label>Option A</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Answer A"
                  />
                </div>
                <div className="academic_form_group">
                  <label>Option B</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Answer B"
                  />
                </div>
                <div className="academic_form_group">
                  <label>Option C</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Answer C"
                  />
                </div>
                <div className="academic_form_group">
                  <label>Option D</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Answer D"
                  />
                </div>
              </div>

              <div className="academic_form_group">
                <label>Correct Answer Key</label>
                <select className="form-input">
                  <option value="A">Option A</option>
                  <option value="B">Option B</option>
                  <option value="C">Option C</option>
                  <option value="D">Option D</option>
                </select>
              </div>

              <button type="button" className="btn-primary academic_full_btn">
                + Add Question to Bank
              </button>
            </div>

            {/* Bottom-Left Card: Exam Timer & Publish Controls */}
            <div className="timer_input">
              <h3>Exam Timer & Status</h3>

              <div className="academic_form_group">
                <label>Duration (Minutes)</label>
                <input
                  type="number"
                  min="5"
                  max="180"
                  defaultValue={45}
                  className="form-input"
                />
              </div>

              <div className="academic_form_group">
                <label>Pass Mark (%)</label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  defaultValue={50}
                  className="form-input"
                />
              </div>

              <button type="button" className="btn-secondary academic_full_btn">
                Save Exam Settings
              </button>
            </div>

            {/* Full-Height Right Card: CBT Question Bank */}
            <div className="question_bank">
              <div className="question_bank_header">
                <div>
                  <h3>CBT Question Bank</h3>
                  <p className="bank_subtitle">
                    CSC 301 &bull; 2 Questions Added
                  </p>
                </div>

                <div className="publish_toggle_box">
                  <span className="badge-pending">DRAFT</span>
                  <button type="button" className="btn-primary">
                    Publish Live
                  </button>
                </div>
              </div>

              <div className="bank_questions_list">
                {/* Sample Question Card 1 */}
                <div className="bank_question_card">
                  <div className="bank_q_top">
                    <span className="bank_q_num">Question 1</span>
                    <button type="button" className="btn-danger">
                      Delete
                    </button>
                  </div>
                  <p className="bank_q_text">
                    What is the worst-case time complexity of searching an
                    element in a balanced Binary Search Tree?
                  </p>
                  <div className="bank_q_options">
                    <div className="bank_opt">A. O(1)</div>
                    <div className="bank_opt correct">B. O(log n) &#10003;</div>
                    <div className="bank_opt">C. O(n)</div>
                    <div className="bank_opt">D. O(n log n)</div>
                  </div>
                </div>

                {/* Sample Question Card 2 */}
                <div className="bank_question_card">
                  <div className="bank_q_top">
                    <span className="bank_q_num">Question 2</span>
                    <button type="button" className="btn-danger">
                      Delete
                    </button>
                  </div>
                  <p className="bank_q_text">
                    Which data structure operates strictly on a First-In,
                    First-Out (FIFO) principle?
                  </p>
                  <div className="bank_q_options">
                    <div className="bank_opt">A. Stack</div>
                    <div className="bank_opt">B. Binary Tree</div>
                    <div className="bank_opt correct">C. Queue &#10003;</div>
                    <div className="bank_opt">D. Hash Table</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {page === "Course Materials" && (
          <div className="Course_material_grid">
            <div className="course">
              <h3>Select Course</h3>
              <label htmlFor="">Program</label>
              <select name="" id="">
                <option value="">Computer Science</option>
                <option value="">Medecine</option>
                <option value="">Pharmarcology</option>
              </select>
              <label htmlFor="">course</label>
              <select name="" id="">
                <option value="">Computer Science</option>
                <option value="">Medecine</option>
                <option value="">Pharmarcology</option>
              </select>
            </div>
            <div className="schedule_lecture">
              <p className="card_section_title">Next Lecture Schedule</p>

              <div className="schedule_row">
                <div className="field_group">
                  <label>Date / Day</label>
                  <input type="date" />
                </div>
                <div className="field_group">
                  <label>Time</label>
                  <input type="time" />
                </div>
              </div>

              <div className="schedule_row venue_row">
                <div className="field_group">
                  <label>Venue / Link</label>
                  <input
                    type="text"
                    placeholder="e.g., Hall B - Science Complex"
                  />
                </div>
                <button type="button" className="btn-primary">
                  Update Schedule
                </button>
              </div>
            </div>

            {/* Bottom-Right Card: Course Study Materials */}
            <div className="course_material">
              <p className="card_section_title">Course Study Materials</p>

              <div className="material_add_row">
                <input
                  type="text"
                  placeholder="Material Title (e.g., Week 1 Notes)"
                />
                <select>
                  <option value="PDF">PDF</option>
                  <option value="VIDEO">VIDEO</option>
                </select>
                <input type="url" placeholder="https://resource-link..." />
                <button type="button" className="btn-primary">
                  + Add Material
                </button>
              </div>

              <div className="material_list">
                <div className="material_list_row">
                  <div className="material_left">
                    <span className="mat_tag pdf">PDF</span>
                    <span>Week 1: Introduction & Complexity Analysis</span>
                  </div>
                  <button type="button" className="btn-danger">
                    Delete
                  </button>
                </div>

                <div className="material_list_row">
                  <div className="material_left">
                    <span className="mat_tag video">VIDEO</span>
                    <span>Lecture Recording: Trees & Graphs</span>
                  </div>
                  <button type="button" className="btn-danger">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        {page === "Student Directory" && (
          <div className="directory_wrapper">
            {/* Universal Search, Filter & Sort Toolbar */}
            <div className="admin_table_toolbar">
              <input
                type="text"
                className="toolbar_search"
                placeholder="Search by matric no, student name, or program..."
              />

              <div className="toolbar_pills">
                <button type="button" className="filter_pill active">
                  All
                </button>
                <button type="button" className="filter_pill">
                  Active
                </button>
                <button type="button" className="filter_pill">
                  Suspended
                </button>
                <button type="button" className="filter_pill">
                  Gate 2 Cleared
                </button>
              </div>

              <select className="toolbar_sort">
                <option value="newest">Sort: Newest First</option>
                <option value="name">Sort: Name (A–Z)</option>
                <option value="attendance">Sort: Highest Attendance</option>
              </select>
            </div>

            {/* Student Oversight Table */}
            <div className="admission_table_overview">
              <table>
                <thead>
                  <tr>
                    <th>Matric No &amp; Name</th>
                    <th>Program</th>
                    <th>Attendance</th>
                    <th>Gate 1 (Admission)</th>
                    <th>Gate 2 (School Fee)</th>
                    <th>Status</th>
                    <th>Oversight Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>UNI/2026/CSC/042</strong>
                      <div className="sub_text">Joshua Adebayo</div>
                    </td>
                    <td>B.Sc. Computer Science</td>
                    <td>
                      <strong>92%</strong>
                    </td>
                    <td>
                      <span className="badge-paid">PAID</span>
                    </td>
                    <td>
                      <span className="badge-paid">PAID</span>
                    </td>
                    <td>
                      <span className="badge-paid">Active</span>
                    </td>
                    <td>
                      <button type="button" className="btn-secondary">
                        Reset Exam
                      </button>
                      <button type="button" className="btn-danger">
                        Revoke Access
                      </button>
                    </td>
                  </tr>

                  <tr>
                    <td>
                      <strong>UNI/2026/MED/019</strong>
                      <div className="sub_text">Zainab Bello</div>
                    </td>
                    <td>MBBS Medicine &amp; Surgery</td>
                    <td>
                      <strong>88%</strong>
                    </td>
                    <td>
                      <span className="badge-paid">PAID</span>
                    </td>
                    <td>
                      <span className="badge-pending">UNPAID</span>
                    </td>
                    <td>
                      <span className="badge-paid">Active</span>
                    </td>
                    <td>
                      <button type="button" className="btn-secondary">
                        Reset Exam
                      </button>
                      <button type="button" className="btn-danger">
                        Revoke Access
                      </button>
                    </td>
                  </tr>

                  <tr>
                    <td>
                      <strong>UNI/2026/ACC/084</strong>
                      <div className="sub_text">Chinedu Okafor</div>
                    </td>
                    <td>B.Sc. Accounting</td>
                    <td>
                      <strong>64%</strong>
                    </td>
                    <td>
                      <span className="badge-paid">PAID</span>
                    </td>
                    <td>
                      <span className="badge-unpaid">SUSPENDED</span>
                    </td>
                    <td>
                      <span className="badge-unpaid">Suspended</span>
                    </td>
                    <td>
                      <button type="button" className="btn-primary">
                        Restore Access
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {page === "Announcement" && (
          <div className="announcement_grid">
            <div className="announcement_history">
              <h2 className="announcement_heading">Compose New Ammouncement</h2>
              <label htmlFor="">Announcement Title</label>
              <input type="text" />
              <label htmlFor="">Category</label>
              <select name="" id="">
                <option value="Exam_Timetable">Exam Timetable</option>
                <option value="Fee_Reminder">Fee Reminder</option>
                <option value="">Public Holiday</option>
              </select>
              <label htmlFor="">Target Audience</label>
              <div className="Target_audience_button">
                <button>All User</button>
                <button>Applicant only</button>
                <button>Admitted Student</button>
                <button>Deptors</button>
              </div>
              <label htmlFor="">Message</label>
              <textarea name="" id=""></textarea>
              <button className="btn-primary academic_full_btn">
                Publish Announcement
              </button>
            </div>
            <div className="announcement_history">
              <div className="history_header">
                <p>Announcement History</p>
                <select>
                  <option value="ALL">All</option>
                  <option value="APPLICANTS">Applicant</option>
                  <option value="STUDENTS">Student</option>
                  <option value="DEBTORS">Debtors</option>
                </select>
              </div>

              <div className="Announcement_history_card">
                <div className="card_top_row">
                  <div className="badge_group">
                    <span className="cat_badge">Category</span>
                    <span className="aud_badge">All</span>
                  </div>
                  <span className="card_date">Nov 30, 2026</span>
                </div>

                <div className="card_body_row">
                  <div>
                    <h4>Heading</h4>
                    <p>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Quasi nulla earum nobis velit aperiam harum omnis,
                      officiis perspiciatis iste.
                    </p>
                  </div>
                  <button type="button" className="btn-danger">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default memo(AdminDashboard);
