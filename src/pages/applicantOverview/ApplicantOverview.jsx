import { memo, useState } from "react";
import "./applicantoverview.css";
import logo from "../../../public/logo.png";
import {
  Nigeria_state,
  OLEVEL_GRADES,
  OLEVEL_SUBJECTS,
  UNIVERSITY_PROGRAMS,
  YEAR_OF_GRADUATION,
} from "./Data.js";

const ApplicantOverview = () => {
  const [overview, setOverview] = useState(true);
  const [changeForm, setChangeForm] = useState(1);
  return (
    <div className="applicant_overview_container">
      <div className="applicant_overview_child">
        <div className="header">
          <img src={logo} alt="" />
          <img src={logo} alt="" />
        </div>
        <div className="registration_announcement">
          <button onClick={() => setOverview(true)}>Registration</button>
          <button onClick={() => setOverview(false)}>Announcement</button>
        </div>
        {overview && (
          <div>
            <div>
              <div className="overview_tabs">
                <button
                  onClick={() => setChangeForm(1)}
                  className={`overview_tab_btn ${changeForm == 1 ? "active" : ""}`}
                >
                  Personal Info
                </button>
                <button
                  onClick={() => setChangeForm(2)}
                  className={`overview_tab_btn ${changeForm == 2 ? "active" : ""}`}
                >
                  Academic Record
                </button>
                <button
                  onClick={() => setChangeForm(3)}
                  className={`overview_tab_btn ${changeForm == 3 ? "active" : ""}`}
                >
                  Program Selection
                </button>
              </div>
              <div className="overview_form">
                <form onSubmit={(e) => e.preventDefault()}>
                  {changeForm == 1 && (
                    <div>
                      <div className="overview_form_group">
                        <div>
                          <label htmlFor="">Full Name</label>

                          <input type="text" name="" id="" required />

                          <label htmlFor="">Email Address</label>

                          <input type="email" name="" id="" required />

                          <label htmlFor="">Phone Number</label>

                          <input type="tel" name="" id="" required />

                          <label htmlFor="">Date Of Birth</label>
                          <input type="date" name="" id="" required />
                        </div>
                        <div>
                          <label htmlFor="">State Of Origin</label>
                          <select name="" id="">
                            {Nigeria_state.map((state) => (
                              <option value={state}>{state}</option>
                            ))}
                          </select>

                          <label htmlFor="">Gender</label>
                          <select name="" id="">
                            <option value="Male">Male</option>

                            <option value="Female">Female</option>
                          </select>

                          <label htmlFor="">Guidiance Full Name</label>

                          <input type="text" name="" id="" required />

                          <label htmlFor="">Guidiance Phone Number</label>

                          <input type="email" name="" id="" required />
                        </div>
                      </div>
                      <div className="next_pre_submit_btn">
                        <button
                          type="submit"
                          className="btn1"
                          onClick={() => setChangeForm(2)}
                        >
                          Next →
                        </button>
                      </div>
                    </div>
                  )}
                  {changeForm == 2 && (
                    <div>
                      <div className="overview_personal_info">
                        <div className="overview_flex">
                          <div className="">
                            <label>Secondry School Attended</label>
                            <input type="text" name="" id="" required />
                            <label>Year of Graduation</label>
                            <select name="" id="" required>
                              {YEAR_OF_GRADUATION.map((year) => (
                                <option value={year}>{year}</option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label>UTME Score</label>
                            <input type="text" min="0" max="400" />
                            <label>O'Level Exam Type</label>
                            <select name="" id="">
                              <option value="WAEC">WAEC</option>
                              <option value="NECO">NECO</option>
                              <option value="JAMB">NABTEB</option>
                              <option value="GCE">GCE</option>
                              <option value="OTHER">Other</option>
                            </select>
                          </div>
                          <div>
                            <label>O'Level Exam Year</label>
                            <select id="">
                              {YEAR_OF_GRADUATION.map((year) => (
                                <option value={year}>{year}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <div>
                          <div>
                            {[1, 2, 3, 4, 5].map((no) => (
                              <div key={no} className="olevel_row">
                                {no === 1 ? (
                                  <input
                                    type="text"
                                    value="English Language"
                                    className="form-input"
                                    disabled
                                  />
                                ) : no === 2 ? (
                                  <input
                                    type="text"
                                    value="Mathematics"
                                    className="form-input"
                                    disabled
                                  />
                                ) : (
                                  <select className="form-input" required>
                                    <option value="">
                                      -- Select Core Subject {no} --
                                    </option>
                                    {OLEVEL_SUBJECTS.map((sub) => (
                                      <option key={sub} value={sub}>
                                        {sub}
                                      </option>
                                    ))}
                                  </select>
                                )}

                                <select className="form-input" required>
                                  <option value="">Grade</option>
                                  {OLEVEL_GRADES.map((grade) => (
                                    <option key={grade} value={grade}>
                                      {grade}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="next_pre_submit_btn">
                        <button
                          className="btn1"
                          onClick={() => setChangeForm(3)}
                          type="submit"
                        >
                          Next →
                        </button>
                        <button
                          className="btn2"
                          onClick={() => setChangeForm(1)}
                        >
                          ← Previous
                        </button>
                      </div>
                    </div>
                  )}
                  {changeForm == 3 && (
                    <div>
                      <div className="overview_form_group_program_selection">
                        <div>
                          <label htmlFor="">Academic program</label>
                          <br />
                          <select name="" id="">
                            {UNIVERSITY_PROGRAMS.map((program) => (
                              <option value={program}>{program}</option>
                            ))}
                          </select>
                          <div>
                            <h3>Summary Box</h3>
                            <div className="box_message">
                              <p></p>
                            </div>
                            <div className="">
                              <input type="checkbox" required />
                              <span>
                                Confirm that all academic and personal details
                                submitted are accurate.
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="next_pre_submit_btn">
                        <button type="submit" className="btn1">
                          Submit
                        </button>
                        <button
                          className="btn2"
                          onClick={() => setChangeForm(2)}
                        >
                          ← Previous
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        )}
        {!overview && (
          <div>
            <div className="announcement">
              <div>
                <h1>Announcement</h1>
                <p>
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Architecto explicabo, corporis dolores placeat alias saepe
                  dignissimos consectetur aspernatur rem distinctio, officia
                  enim quisquam molestias eaque et natus temporibus ut. Ullam?
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default memo(ApplicantOverview);
