import os
from dotenv import load_dotenv

load_dotenv()
from flask import Flask, request
from flask_cors import CORS
import mysql.connector
from werkzeug.security import generate_password_hash, check_password_hash
from ai_model import analyze_symptoms
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity

app = Flask(__name__)
CORS(app)
app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY")

jwt = JWTManager(app)

# =========================================
# MySQL Connection
# =========================================

def get_db_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password=os.getenv("DB_PASSWORD")
        database="smart_healthcare"
    )


# =========================================
# Home API
# =========================================

@app.route("/")
def home():
    return {
        "message": "Smart Healthcare Backend is running successfully!"
    }


# =========================================
# Test MySQL Connection
# =========================================

@app.route("/test-db")
def test_db():
    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute("SELECT DATABASE()")
        database = cursor.fetchone()

        cursor.close()
        connection.close()

        return {
            "message": "MySQL connected successfully!",
            "database": database[0]
        }

    except Exception as e:
        return {
            "message": "MySQL connection failed",
            "error": str(e)
        }, 500


# =========================================
# Patient Registration API
# =========================================

@app.route("/register", methods=["POST"])
def register_patient():

    data = request.get_json()

    full_name = data.get("full_name")
    mobile = data.get("mobile")
    email = data.get("email")
    date_of_birth = data.get("date_of_birth")
    gender = data.get("gender")
    address = data.get("address")
    password = data.get("password")

    # Check required fields
    if not full_name or not mobile or not password:
        return {
            "message": "Full name, mobile number and password are required."
        }, 400

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        # Hash password before storing
        hashed_password = generate_password_hash(password)

        query = """
            INSERT INTO patients
            (full_name, mobile, email, date_of_birth, gender, address, password)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
        """

        values = (
            full_name,
            mobile,
            email,
            date_of_birth,
            gender,
            address,
            hashed_password
        )

        cursor.execute(query, values)
        connection.commit()

        cursor.close()
        connection.close()

        return {
            "message": "Patient registered successfully!"
        }, 201

    except mysql.connector.Error as e:
        return {
            "message": "Registration failed",
            "error": str(e)
        }, 500


# =========================================
# Patient Login API
# =========================================

@app.route("/login", methods=["POST"])
def login_patient():

    data = request.get_json()

    login_value = data.get("login_value")
    password = data.get("password")

    # Check required fields
    if not login_value or not password:
        return {
            "message": "Email/mobile number and password are required."
        }, 400

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        # Search using email OR mobile number
        query = """
            SELECT
                id,
                full_name,
                mobile,
                email,
                date_of_birth,
                gender,
                address,
                password
            FROM patients
            WHERE email = %s OR mobile = %s
        """

        cursor.execute(query, (login_value, login_value))

        patient = cursor.fetchone()

        cursor.close()
        connection.close()

        # Patient not found
        if not patient:
            return {
                "message": "Invalid email/mobile number or password."
            }, 401

        # Check password
        if not check_password_hash(patient["password"], password):
            return {
                "message": "Invalid email/mobile number or password."
            }, 401

        # Create JWT token
        access_token = create_access_token(
            identity=str(patient["id"])
        )

        return {
            "message": "Login successful!",
            "access_token": access_token,
            "patient": {
                "id": patient["id"],
                "full_name": patient["full_name"],
                "mobile": patient["mobile"],
                "email": patient["email"],
                "date_of_birth": patient["date_of_birth"],
                "gender": patient["gender"],
                "address": patient["address"]
            }
        }, 200

    except mysql.connector.Error as e:
        return {
            "message": "Login failed.",
            "error": str(e)
        }, 500

@app.route("/doctor-login", methods=["POST"])
def doctor_login():

    data = request.get_json()

    login_value = data.get("login_value")
    password = data.get("password")

    # Check required fields
    if not login_value or not password:
        return {
            "message": "Email/mobile number and password are required."
        }, 400

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        # Search doctor using email OR mobile number
        query = """
            SELECT
                id,
                full_name,
                mobile,
                email,
                specialization,
                password
            FROM doctors
            WHERE email = %s OR mobile = %s
        """

        cursor.execute(query, (login_value, login_value))

        doctor = cursor.fetchone()

        cursor.close()
        connection.close()

        # Doctor not found
        if not doctor:
            return {
                "message": "Invalid email/mobile number or password."
            }, 401

        # Check password
        if not check_password_hash(doctor["password"], password):
            return {
                "message": "Invalid email/mobile number or password."
            }, 401

        # Create JWT token
        access_token = create_access_token(
            identity=str(doctor["id"])
        )

        return {
            "message": "Doctor login successful!",
            "access_token": access_token,
            "doctor": {
                "id": doctor["id"],
                "full_name": doctor["full_name"],
                "mobile": doctor["mobile"],
                "email": doctor["email"],
                "specialization": doctor["specialization"]
            }
        }, 200

    except mysql.connector.Error as e:
        return {
            "message": "Doctor login failed.",
            "error": str(e)
        }, 500
    
@app.route("/doctor-patients", methods=["GET"])
@jwt_required()
def doctor_patients():

    try:
        current_doctor_id = get_jwt_identity()

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        query = """
            SELECT
                id,
                full_name,
                mobile,
                email,
                date_of_birth,
                gender
            FROM patients
            ORDER BY created_at DESC
        """

        cursor.execute(query)
        patients = cursor.fetchall()

        cursor.close()
        connection.close()

        return {
            "patients": patients
        }, 200

    except mysql.connector.Error as e:

        return {
            "message": "Unable to fetch patients.",
            "error": str(e)
        }, 500

@app.route("/doctor-patient/<int:patient_id>", methods=["GET"])
@jwt_required()
def doctor_patient_details(patient_id):

    try:
        current_doctor_id = get_jwt_identity()

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        # Get patient information
        cursor.execute("""
            SELECT
                id,
                full_name,
                mobile,
                email,
                date_of_birth,
                gender,
                address
            FROM patients
            WHERE id = %s
        """, (patient_id,))

        patient = cursor.fetchone()

        if not patient:
            cursor.close()
            connection.close()

            return {
                "message": "Patient not found."
            }, 404

        # Get patient's symptom history
        cursor.execute("""
            SELECT
                id,
                symptoms,
                duration,
                severity,
                possible_condition,
                advice,
                created_at
            FROM symptom_records
            WHERE patient_id = %s
            ORDER BY created_at DESC
        """, (patient_id,))

        symptoms = cursor.fetchall()

        cursor.close()
        connection.close()

        return {
            "patient": patient,
            "symptoms": symptoms
        }, 200

    except mysql.connector.Error as e:

        return {
            "message": "Unable to fetch patient details.",
            "error": str(e)
        }, 500
    
@app.route("/doctor-appointments/<int:doctor_id>", methods=["GET"])
@jwt_required()
def doctor_appointments(doctor_id):

    try:
        current_doctor_id = get_jwt_identity()

        # Make sure the logged-in doctor can access only their appointments
        if str(current_doctor_id) != str(doctor_id):
            return {
                "message": "You are not authorized to access these appointments."
            }, 403

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        query = """
            SELECT
                a.id,
                a.appointment_date,
                CAST(a.appointment_time AS CHAR) AS appointment_time,
                a.reason,
                a.status,
                p.full_name AS patient_name,
                p.mobile AS patient_mobile
            FROM appointments a
            JOIN patients p ON a.patient_id = p.id
            WHERE a.doctor_id = %s
            ORDER BY a.appointment_date ASC, a.appointment_time ASC
        """

        cursor.execute(query, (doctor_id,))
        appointments = cursor.fetchall()

        cursor.close()
        connection.close()

        return {
            "appointments": appointments
        }, 200

    except mysql.connector.Error as e:

        return {
            "message": "Unable to fetch appointments.",
            "error": str(e)
        }, 500


@app.route("/patient-appointments/<int:patient_id>", methods=["GET"])
@jwt_required()
def patient_appointments(patient_id):

    try:
        # Get patient ID from JWT token
        current_user_id = get_jwt_identity()

        # Make sure the logged-in patient can only see their own appointments
        if str(current_user_id) != str(patient_id):
            return {
                "message": "You are not authorized to access these appointments."
            }, 403

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        query = """
            SELECT
                a.id,
                CAST(a.appointment_date AS CHAR) AS appointment_date,
                CAST(a.appointment_time AS CHAR) AS appointment_time,
                a.reason,
                a.status,
                d.full_name AS doctor_name,
                d.specialization
            FROM appointments a
            JOIN doctors d ON a.doctor_id = d.id
            WHERE a.patient_id = %s
            ORDER BY a.appointment_date ASC, a.appointment_time ASC
        """

        cursor.execute(query, (patient_id,))
        appointments = cursor.fetchall()

        cursor.close()
        connection.close()

        return {
            "appointments": appointments
        }, 200

    except mysql.connector.Error as e:
        return {
            "message": "Unable to fetch appointments.",
            "error": str(e)
        }, 500
    
@app.route("/book-appointment", methods=["POST"])
@jwt_required()
def book_appointment():

    try:
        current_user_id = get_jwt_identity()

        data = request.get_json()

        doctor_id = data.get("doctor_id")
        appointment_date = data.get("appointment_date")
        appointment_time = data.get("appointment_time")
        reason = data.get("reason")

        # Patient ID comes from JWT
        patient_id = current_user_id

        # Check required fields
        if not doctor_id or not appointment_date or not appointment_time:
            return {
                "message": "Please provide doctor, date and time."
            }, 400

        # -----------------------------------------
        # Validate appointment date and time
        # -----------------------------------------

        from datetime import datetime

        try:
            appointment_datetime = datetime.strptime(
                f"{appointment_date} {appointment_time}",
                "%Y-%m-%d %H:%M"
            )
        except ValueError:
            return {
                "message": "Invalid appointment date or time format."
            }, 400

        # Do not allow past appointments
        if appointment_datetime <= datetime.now():
            return {
                "message": "You cannot book an appointment in the past."
            }, 400

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        # -----------------------------------------
        # Check whether doctor exists
        # -----------------------------------------

        cursor.execute("""
            SELECT id, full_name, specialization
            FROM doctors
            WHERE id = %s
        """, (doctor_id,))

        doctor = cursor.fetchone()

        if not doctor:
            cursor.close()
            connection.close()

            return {
                "message": "Selected doctor does not exist."
            }, 404

        # -----------------------------------------
        # Check whether doctor is already booked
        # -----------------------------------------

        check_query = """
            SELECT id
            FROM appointments
            WHERE doctor_id = %s
              AND appointment_date = %s
              AND appointment_time = %s
              AND status != 'Cancelled'
        """

        cursor.execute(
            check_query,
            (
                doctor_id,
                appointment_date,
                appointment_time
            )
        )

        existing_appointment = cursor.fetchone()

        if existing_appointment:
            cursor.close()
            connection.close()

            return {
                "message": "This doctor is already booked for this date and time."
            }, 409

        # -----------------------------------------
        # Create new appointment
        # -----------------------------------------

        insert_query = """
            INSERT INTO appointments
            (patient_id, doctor_id, appointment_date, appointment_time, reason)
            VALUES (%s, %s, %s, %s, %s)
        """

        cursor.execute(
            insert_query,
            (
                patient_id,
                doctor_id,
                appointment_date,
                appointment_time,
                reason
            )
        )

        connection.commit()

        cursor.close()
        connection.close()

        return {
            "message": "Appointment booked successfully!"
        }, 201

    except mysql.connector.Error as e:

        return {
            "message": "Unable to book appointment.",
            "error": str(e)
        }, 500

@app.route("/admin-appointments", methods=["GET"])
@jwt_required()
def admin_appointments():

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        query = """
            SELECT
                a.id,
                a.appointment_date,
                CAST(a.appointment_time AS CHAR) AS appointment_time,
                a.reason,
                a.status,
                p.full_name AS patient_name,
                p.mobile AS patient_mobile,
                d.full_name AS doctor_name,
                d.specialization
            FROM appointments a
            JOIN patients p ON a.patient_id = p.id
            JOIN doctors d ON a.doctor_id = d.id
            ORDER BY a.appointment_date DESC, a.appointment_time DESC
        """

        cursor.execute(query)
        appointments = cursor.fetchall()

        cursor.close()
        connection.close()

        return {
            "appointments": appointments
        }, 200

    except mysql.connector.Error as e:
        return {
            "message": "Unable to fetch appointments.",
            "error": str(e)
        }, 500
    
@app.route("/cancel-appointment/<int:appointment_id>", methods=["PUT"])
@jwt_required()
def cancel_appointment(appointment_id):

    try:
        current_user_id = get_jwt_identity()

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        # Check whether this appointment belongs to the logged-in patient
        query = """
            SELECT id, patient_id, status
            FROM appointments
            WHERE id = %s
        """

        cursor.execute(query, (appointment_id,))
        appointment = cursor.fetchone()

        if not appointment:
            cursor.close()
            connection.close()

            return {
                "message": "Appointment not found."
            }, 404

        # Make sure the logged-in patient owns this appointment
        if str(appointment["patient_id"]) != str(current_user_id):
            cursor.close()
            connection.close()

            return {
                "message": "You are not authorized to cancel this appointment."
            }, 403

        # Check if already cancelled
        if appointment["status"] == "Cancelled":
            cursor.close()
            connection.close()

            return {
                "message": "Appointment is already cancelled."
            }, 400

        # Cancel the appointment
        update_query = """
            UPDATE appointments
            SET status = 'Cancelled'
            WHERE id = %s
        """

        cursor.execute(update_query, (appointment_id,))
        connection.commit()

        cursor.close()
        connection.close()

        return {
            "message": "Appointment cancelled successfully!"
        }, 200

    except mysql.connector.Error as e:
        return {
            "message": "Unable to cancel appointment.",
            "error": str(e)
        }, 500

@app.route("/update-appointment-status/<int:appointment_id>", methods=["PUT"])
@jwt_required()
def update_appointment_status(appointment_id):

    try:
        current_doctor_id = get_jwt_identity()

        data = request.get_json()
        status = data.get("status")

        if status not in ["Accepted", "Rejected"]:
            return {
                "message": "Invalid appointment status."
            }, 400

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        # Check whether this appointment belongs to the logged-in doctor
        cursor.execute("""
            SELECT id, doctor_id, status
            FROM appointments
            WHERE id = %s
        """, (appointment_id,))

        appointment = cursor.fetchone()

        if not appointment:
            cursor.close()
            connection.close()

            return {
                "message": "Appointment not found."
            }, 404

        # Make sure the logged-in doctor owns this appointment
        if str(appointment["doctor_id"]) != str(current_doctor_id):
            cursor.close()
            connection.close()

            return {
                "message": "You are not authorized to update this appointment."
            }, 403
                # Do not change the status of a cancelled appointment
        if appointment["status"] == "Cancelled":
            cursor.close()
            connection.close()

            return {
                "message": "Cancelled appointments cannot be accepted or rejected."
            }, 400

        # Update appointment status
        update_query = """
            UPDATE appointments
            SET status = %s
            WHERE id = %s
        """

        cursor.execute(
            update_query,
            (status, appointment_id)
        )

        connection.commit()

        cursor.close()
        connection.close()

        return {
            "message": f"Appointment {status.lower()} successfully!"
        }, 200

    except mysql.connector.Error as e:
        return {
            "message": "Unable to update appointment.",
            "error": str(e)
        }, 500
    
@app.route("/add-medical-record", methods=["POST"])
@jwt_required()
def add_medical_record():

    try:
        current_doctor_id = get_jwt_identity()

        data = request.get_json()

        patient_id = data.get("patient_id")
        diagnosis = data.get("diagnosis")
        prescription = data.get("prescription")
        doctor_notes = data.get("doctor_notes")

        if not patient_id:
            return {
                "message": "Patient information is required."
            }, 400

        connection = get_db_connection()
        cursor = connection.cursor()

        query = """
            INSERT INTO medical_records
            (patient_id, doctor_id, diagnosis, prescription, doctor_notes)
            VALUES (%s, %s, %s, %s, %s)
        """

        cursor.execute(
            query,
            (
                patient_id,
                current_doctor_id,
                diagnosis,
                prescription,
                doctor_notes
            )
        )

        connection.commit()

        cursor.close()
        connection.close()

        return {
            "message": "Medical record saved successfully!"
        }, 201

    except mysql.connector.Error as e:

        return {
            "message": "Unable to save medical record.",
            "error": str(e)
        }, 500

@app.route("/patient-medical-records/<int:patient_id>", methods=["GET"])
@jwt_required()
def patient_medical_records(patient_id):

    try:
        # Get patient ID from JWT token
        current_user_id = get_jwt_identity()

        # Make sure the logged-in patient can only see their own records
        if str(current_user_id) != str(patient_id):
            return {
                "message": "You are not authorized to access these medical records."
            }, 403

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        query = """
            SELECT
                m.id,
                m.diagnosis,
                m.prescription,
                m.doctor_notes,
                m.created_at,
                d.full_name AS doctor_name,
                d.specialization
            FROM medical_records m
            JOIN doctors d ON m.doctor_id = d.id
            WHERE m.patient_id = %s
            ORDER BY m.created_at DESC
        """

        cursor.execute(query, (patient_id,))
        records = cursor.fetchall()

        cursor.close()
        connection.close()

        return {
            "records": records
        }, 200

    except mysql.connector.Error as e:
        return {
            "message": "Unable to fetch medical records.",
            "error": str(e)
        }, 500
    
@app.route("/admin-login", methods=["POST"])
def admin_login():

    data = request.get_json()

    login_value = data.get("login_value")
    password = data.get("password")

    # Check required fields
    if not login_value or not password:
        return {
            "message": "Email/mobile number and password are required."
        }, 400

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        # Search admin using email OR mobile number
        query = """
            SELECT
                id,
                full_name,
                mobile,
                email,
                password
            FROM admins
            WHERE email = %s OR mobile = %s
        """

        cursor.execute(query, (login_value, login_value))

        admin = cursor.fetchone()

        cursor.close()
        connection.close()

        # Admin not found
        if not admin:
            return {
                "message": "Invalid email/mobile number or password."
            }, 401

        # Check password
        if not check_password_hash(admin["password"], password):
            return {
                "message": "Invalid email/mobile number or password."
            }, 401

        # Create JWT token
        access_token = create_access_token(
            identity=str(admin["id"])
        )

        return {
            "message": "Admin login successful!",
            "access_token": access_token,
            "admin": {
                "id": admin["id"],
                "full_name": admin["full_name"],
                "mobile": admin["mobile"],
                "email": admin["email"]
            }
        }, 200

    except mysql.connector.Error as e:
        return {
            "message": "Admin login failed.",
            "error": str(e)
        }, 500

@app.route("/admin-overview", methods=["GET"])
@jwt_required()
def admin_overview():

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute("SELECT COUNT(*) AS total_patients FROM patients")
        total_patients = cursor.fetchone()["total_patients"]

        cursor.execute("SELECT COUNT(*) AS total_doctors FROM doctors")
        total_doctors = cursor.fetchone()["total_doctors"]

        cursor.execute("SELECT COUNT(*) AS total_appointments FROM appointments")
        total_appointments = cursor.fetchone()["total_appointments"]

        cursor.execute("SELECT COUNT(*) AS total_medical_records FROM medical_records")
        total_medical_records = cursor.fetchone()["total_medical_records"]

        cursor.execute("""
            SELECT COUNT(*) AS pending_appointments
            FROM appointments
            WHERE status = 'Pending'
        """)
        pending_appointments = cursor.fetchone()["pending_appointments"]

        cursor.execute("""
            SELECT COUNT(*) AS accepted_appointments
            FROM appointments
            WHERE status = 'Accepted'
        """)
        accepted_appointments = cursor.fetchone()["accepted_appointments"]

        cursor.execute("""
            SELECT COUNT(*) AS rejected_appointments
            FROM appointments
            WHERE status = 'Rejected'
        """)
        rejected_appointments = cursor.fetchone()["rejected_appointments"]

        cursor.close()
        connection.close()

        return {
            "total_patients": total_patients,
            "total_doctors": total_doctors,
            "total_appointments": total_appointments,
            "total_medical_records": total_medical_records,
            "pending_appointments": pending_appointments,
            "accepted_appointments": accepted_appointments,
            "rejected_appointments": rejected_appointments
        }, 200

    except mysql.connector.Error as e:
        return {
            "message": "Unable to fetch system overview.",
            "error": str(e)
        }, 500

# =========================================
# Get Doctor Profile API
# =========================================

@app.route("/doctor/<int:doctor_id>", methods=["GET"])
@jwt_required()
def get_doctor_profile(doctor_id):

    try:
        # Get doctor ID from JWT token
        current_doctor_id = get_jwt_identity()

        # Make sure the logged-in doctor can only access their own profile
        if str(current_doctor_id) != str(doctor_id):
            return {
                "message": "You are not authorized to access this profile."
            }, 403

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        query = """
            SELECT
                id,
                full_name,
                mobile,
                email,
                specialization,
                created_at
            FROM doctors
            WHERE id = %s
        """

        cursor.execute(query, (doctor_id,))

        doctor = cursor.fetchone()

        cursor.close()
        connection.close()

        if not doctor:
            return {
                "message": "Doctor not found."
            }, 404

        return {
            "doctor": doctor
        }, 200

    except mysql.connector.Error as e:
        return {
            "message": "Unable to fetch doctor profile.",
            "error": str(e)
        }, 500
    # =========================================
# Admin Patients API
# =========================================

@app.route("/admin-patients", methods=["GET"])
@jwt_required()
def admin_patients():

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        query = """
            SELECT
                id,
                full_name,
                mobile,
                email,
                date_of_birth,
                gender,
                address,
                created_at
            FROM patients
            ORDER BY created_at DESC
        """

        cursor.execute(query)
        patients = cursor.fetchall()

        cursor.close()
        connection.close()

        return {
            "patients": patients
        }, 200

    except mysql.connector.Error as e:
        return {
            "message": "Unable to fetch patients.",
            "error": str(e)
        }, 500
    # =========================================
# Admin Doctors API
# =========================================

@app.route("/admin-doctors", methods=["GET"])
@jwt_required()
def admin_doctors():

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        query = """
            SELECT
                id,
                full_name,
                mobile,
                email,
                specialization,
                created_at
            FROM doctors
            ORDER BY created_at DESC
        """

        cursor.execute(query)
        doctors = cursor.fetchall()

        cursor.close()
        connection.close()

        return {
            "doctors": doctors
        }, 200

    except mysql.connector.Error as e:
        return {
            "message": "Unable to fetch doctors.",
            "error": str(e)
        }, 500
    
# =========================================
# Get Patient Profile API
# =========================================
@app.route("/patient/<int:patient_id>", methods=["GET"])
@jwt_required()
def get_patient_profile(patient_id):

    try:
        # Get patient ID from the JWT token
        current_user_id = get_jwt_identity()

        # Make sure the logged-in patient can only access their own profile
        if str(current_user_id) != str(patient_id):
            return {
                "message": "You are not authorized to access this profile."
            }, 403

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        query = """
            SELECT
                id,
                full_name,
                mobile,
                email,
                date_of_birth,
                gender,
                address,
                created_at
            FROM patients
            WHERE id = %s
        """

        cursor.execute(query, (patient_id,))

        patient = cursor.fetchone()

        cursor.close()
        connection.close()

        # Patient not found
        if not patient:
            return {
                "message": "Patient not found."
            }, 404

        return {
            "patient": patient
        }, 200

    except mysql.connector.Error as e:
        return {
            "message": "Unable to fetch patient profile.",
            "error": str(e)
        }, 500
# =========================================
# Check Symptoms API
# =========================================

@app.route("/check-symptoms", methods=["POST"])
@jwt_required()
def check_symptoms():

    data = request.get_json()

    symptoms = data.get("symptoms")
    duration = data.get("duration")
    severity = data.get("severity")

    # Check required fields
    if not symptoms or not duration or not severity:
        return {
            "message": "Please provide all symptom details."
        }, 400

    try:
        # Get patient ID from JWT token
        current_user_id = get_jwt_identity()

        connection = get_db_connection()
        cursor = connection.cursor()

        # Analyze symptoms using the ML model
        ai_result = analyze_symptoms(symptoms, severity)

        # Save symptom record using the ID from JWT
        query = """
            INSERT INTO symptom_records
            (patient_id, symptoms, duration, severity, possible_condition, advice)
            VALUES (%s, %s, %s, %s, %s, %s)
        """

        cursor.execute(query, (
            current_user_id,
            symptoms,
            duration,
            severity,
            ai_result["possible_condition"],
            ai_result["advice"]
        ))

        connection.commit()

        cursor.close()
        connection.close()

        return {
            "message": "Symptoms analyzed successfully!",
            "possible_condition": ai_result["possible_condition"],
            "advice": ai_result["advice"],
            "note": ai_result["note"]
        }, 201

    except mysql.connector.Error as e:
        return {
            "message": "Unable to save symptoms.",
            "error": str(e)
        }, 500


# =========================================
# Symptom History API
# =========================================

@app.route("/symptom-history/<int:patient_id>", methods=["GET"])
@jwt_required()
def get_symptom_history(patient_id):

    try:
        # Get patient ID from JWT token
        current_user_id = get_jwt_identity()

        # Make sure the logged-in patient can only see their own history
        if str(current_user_id) != str(patient_id):
            return {
                "message": "You are not authorized to access this symptom history."
            }, 403

        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        query = """
            SELECT
                id,
                symptoms,
                duration,
                severity,
                possible_condition,
                advice,
                created_at
            FROM symptom_records
            WHERE patient_id = %s
            ORDER BY created_at DESC
        """

        cursor.execute(query, (patient_id,))
        records = cursor.fetchall()

        cursor.close()
        connection.close()

        return {
            "records": records
        }, 200

    except mysql.connector.Error as e:
        return {
            "message": "Unable to fetch symptom history.",
            "error": str(e)
        }, 500

# =========================================
# Run Flask
# =========================================
@app.route("/doctors", methods=["GET"])
@jwt_required()
def get_doctors():

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute("""
            SELECT id, full_name, specialization
            FROM doctors
            ORDER BY full_name
        """)

        doctors = cursor.fetchall()

        cursor.close()
        connection.close()

        return {
            "doctors": doctors
        }, 200

    except mysql.connector.Error as e:

        return {
            "message": "Unable to load doctors.",
            "error": str(e)
        }, 500

    # =========================================================
# MEDICINE & PRESCRIPTION APIs
# =========================================================

@app.route("/medicines", methods=["GET"])
@jwt_required()
def get_medicines():

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    cursor.execute("""
        SELECT
            id,
            medicine_name,
            generic_name,
            category,
            price,
            stock,
            prescription_required
        FROM medicines
        ORDER BY medicine_name
    """)

    medicines = cursor.fetchall()

    cursor.close()
    connection.close()

    return {
        "medicines": medicines
    }, 200


@app.route("/create-prescription", methods=["POST"])
@jwt_required()
def create_prescription():

    doctor_id = int(get_jwt_identity())
    data = request.get_json()

    patient_id = data.get("patient_id")
    medical_record_id = data.get("medical_record_id")
    medicines = data.get("medicines")

    if not patient_id:
        return {
            "message": "Patient ID is required."
        }, 400

    if not medicines or not isinstance(medicines, list):
        return {
            "message": "At least one medicine is required."
        }, 400

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:

        # Check patient exists
        cursor.execute(
            "SELECT id FROM patients WHERE id = %s",
            (patient_id,)
        )

        patient = cursor.fetchone()

        if not patient:
            return {
                "message": "Patient not found."
            }, 404

        # Check doctor exists
        cursor.execute(
            "SELECT id FROM doctors WHERE id = %s",
            (doctor_id,)
        )

        doctor = cursor.fetchone()

        if not doctor:
            return {
                "message": "Doctor not found."
            }, 404

        # Create main prescription
        cursor.execute("""
            INSERT INTO prescriptions
            (patient_id, doctor_id, medical_record_id)
            VALUES (%s, %s, %s)
        """, (
            patient_id,
            doctor_id,
            medical_record_id
        ))

        prescription_id = cursor.lastrowid

        # Add medicines
        for medicine in medicines:

            medicine_id = medicine.get("medicine_id")
            dosage = medicine.get("dosage")
            frequency = medicine.get("frequency")
            duration = medicine.get("duration")
            quantity = medicine.get("quantity")

            if not medicine_id or not quantity:
                connection.rollback()

                return {
                    "message": "Medicine ID and quantity are required."
                }, 400

            # Check medicine exists
            cursor.execute("""
                SELECT id
                FROM medicines
                WHERE id = %s
            """, (medicine_id,))

            medicine_data = cursor.fetchone()

            if not medicine_data:
                connection.rollback()

                return {
                    "message": f"Medicine with ID {medicine_id} not found."
                }, 404

            cursor.execute("""
                INSERT INTO prescription_items
                (
                    prescription_id,
                    medicine_id,
                    dosage,
                    frequency,
                    duration,
                    quantity
                )
                VALUES (%s, %s, %s, %s, %s, %s)
            """, (
                prescription_id,
                medicine_id,
                dosage,
                frequency,
                duration,
                quantity
            ))

        connection.commit()

        return {
            "message": "Prescription created successfully.",
            "prescription_id": prescription_id
        }, 201

    except Exception as e:

        connection.rollback()

        print("Create prescription error:", e)

        return {
            "message": "Unable to create prescription."
        }, 500

    finally:

        cursor.close()
        connection.close()


@app.route("/patient-prescriptions/<int:patient_id>", methods=["GET"])
@jwt_required()
def get_patient_prescriptions(patient_id):

    logged_in_patient_id = int(get_jwt_identity())

    # Patient can only access their own prescriptions
    if logged_in_patient_id != patient_id:
        return {
            "message": "Unauthorized access."
        }, 403

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:

        cursor.execute("""
            SELECT
                p.id AS prescription_id,
                p.prescription_date,
                p.status,
                d.full_name AS doctor_name,
                d.specialization
            FROM prescriptions p
            JOIN doctors d
                ON p.doctor_id = d.id
            WHERE p.patient_id = %s
            ORDER BY p.prescription_date DESC
        """, (patient_id,))

        prescriptions = cursor.fetchall()

        for prescription in prescriptions:

            cursor.execute("""
                SELECT
                    pi.id,
                    pi.medicine_id,
                    m.medicine_name,
                    m.generic_name,
                    m.category,
                    m.price,
                    m.stock,
                    pi.dosage,
                    pi.frequency,
                    pi.duration,
                    pi.quantity
                FROM prescription_items pi
                JOIN medicines m
                    ON pi.medicine_id = m.id
                WHERE pi.prescription_id = %s
                ORDER BY pi.id
            """, (prescription["prescription_id"],))

            prescription["medicines"] = cursor.fetchall()

        return {
            "prescriptions": prescriptions
        }, 200

    except Exception as e:

        print("Get prescriptions error:", e)

        return {
            "message": "Unable to load prescriptions."
        }, 500

    finally:

        cursor.close()
        connection.close()

        # =========================================================
# MEDICINE ORDER APIs
# =========================================================

@app.route("/create-medicine-order", methods=["POST"])
@jwt_required()
def create_medicine_order():

    patient_id = int(get_jwt_identity())
    data = request.get_json()

    prescription_id = data.get("prescription_id")
    medicines = data.get("medicines")
    delivery_address = (data.get("delivery_address") or "").strip()

    if not delivery_address:
        return {
        "message": "Delivery address is required."
    }, 400

    if len(delivery_address) < 10:
        return {
        "message": "Please enter a complete delivery address."
    }, 400

    if not prescription_id:
        return {
            "message": "Prescription ID is required."
        }, 400

    if not medicines or not isinstance(medicines, list):
        return {
            "message": "At least one medicine is required."
        }, 400

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:

        # Check prescription belongs to logged-in patient
        cursor.execute("""
            SELECT id
            FROM prescriptions
            WHERE id = %s
            AND patient_id = %s
            AND status = 'Active'
        """, (
            prescription_id,
            patient_id
        ))

        prescription = cursor.fetchone()

        if not prescription:
            return {
                "message": "Prescription not found or is not active."
            }, 404

        total_amount = 0
        order_items = []

        # Validate medicines against prescription
        for item in medicines:

            medicine_id = item.get("medicine_id")
            quantity = item.get("quantity")

            if not medicine_id or not quantity:
                return {
                    "message": "Medicine ID and quantity are required."
                }, 400

            quantity = int(quantity)

            if quantity <= 0:
                return {
                    "message": "Quantity must be greater than zero."
                }, 400

            cursor.execute("""
                SELECT
                    pi.medicine_id,
                    pi.quantity AS prescribed_quantity,
                    m.medicine_name,
                    m.price,
                    m.stock
                FROM prescription_items pi
                JOIN medicines m
                    ON pi.medicine_id = m.id
                WHERE pi.prescription_id = %s
                AND pi.medicine_id = %s
            """, (
                prescription_id,
                medicine_id
            ))

            medicine = cursor.fetchone()

            if not medicine:
                return {
                    "message": f"Medicine ID {medicine_id} is not part of this prescription."
                }, 400

            if medicine["stock"] < quantity:
                return {
                    "message": f"Insufficient stock for {medicine['medicine_name']}."
                }, 400

            if quantity > medicine["prescribed_quantity"]:
                return {
                    "message": (
                        f"Order quantity for {medicine['medicine_name']} "
                        "cannot exceed the prescribed quantity."
                    )
                }, 400

            item_total = float(medicine["price"]) * quantity

            total_amount += item_total

            order_items.append({
                "medicine_id": medicine_id,
                "quantity": quantity,
                "price": medicine["price"]
            })

        # Create order with delivery address
        cursor.execute("""
            INSERT INTO medicine_orders
            (
                patient_id,
                prescription_id,
                total_amount,
                order_status,
                delivery_address
            )
            VALUES (%s, %s, %s, 'Pending', %s)
        """, (
           patient_id,
           prescription_id,
           total_amount,
           delivery_address
        ))

        order_id = cursor.lastrowid

        # Add order items and reduce stock
        for item in order_items:

            cursor.execute("""
                INSERT INTO medicine_order_items
                (
                    order_id,
                    medicine_id,
                    quantity,
                    price
                )
                VALUES (%s, %s, %s, %s)
            """, (
                order_id,
                item["medicine_id"],
                item["quantity"],
                item["price"]
            ))

            cursor.execute("""
                UPDATE medicines
                SET stock = stock - %s
                WHERE id = %s
            """, (
                item["quantity"],
                item["medicine_id"]
            ))

        connection.commit()

        return {
            "message": "Medicine order placed successfully.",
            "order_id": order_id,
            "total_amount": total_amount
        }, 201

    except Exception as e:

        connection.rollback()

        print("Create medicine order error:", e)

        return {
            "message": "Unable to create medicine order."
        }, 500

    finally:

        cursor.close()
        connection.close()


@app.route("/patient-medicine-orders/<int:patient_id>", methods=["GET"])
@jwt_required()
def get_patient_medicine_orders(patient_id):

    logged_in_patient_id = int(get_jwt_identity())

    # Patient can only view their own orders
    if logged_in_patient_id != patient_id:
        return {
            "message": "Unauthorized access."
        }, 403

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    try:

        cursor.execute("""
    SELECT
        mo.id AS order_id,
        mo.prescription_id,
        mo.total_amount,
        mo.order_status,
        mo.delivery_address,
        mo.created_at
    FROM medicine_orders mo
    WHERE mo.patient_id = %s
    ORDER BY mo.created_at DESC
""", (patient_id,))

        orders = cursor.fetchall()

        for order in orders:

            cursor.execute("""
                SELECT
                    moi.medicine_id,
                    m.medicine_name,
                    m.generic_name,
                    moi.quantity,
                    moi.price
                FROM medicine_order_items moi
                JOIN medicines m
                    ON moi.medicine_id = m.id
                WHERE moi.order_id = %s
            """, (order["order_id"],))

            order["medicines"] = cursor.fetchall()

        return {
            "orders": orders
        }, 200

    except Exception as e:

        print("Get medicine orders error:", e)

        return {
            "message": "Unable to load medicine orders."
        }, 500

    finally:

        cursor.close()
        connection.close()

        # ==========================================
# Doctor - Get Patient Medical Records
# ==========================================

@app.route("/doctor-patient-records/<int:patient_id>", methods=["GET"])
@jwt_required()
def doctor_patient_records(patient_id):

    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        query = """
            SELECT
                mr.id,
                mr.patient_id,
                mr.doctor_id,
                mr.diagnosis,
                mr.prescription,
                mr.doctor_notes,
                mr.created_at,
                d.full_name AS doctor_name,
                d.specialization
            FROM medical_records mr
            JOIN doctors d ON mr.doctor_id = d.id
            WHERE mr.patient_id = %s
            ORDER BY mr.created_at DESC
        """

        cursor.execute(query, (patient_id,))
        records = cursor.fetchall()

        cursor.close()
        connection.close()

        return {
            "records": records
        }, 200

    except mysql.connector.Error as e:
        return {
            "message": "Unable to fetch patient medical records.",
            "error": str(e)
        }, 500

# =========================================================
# ADMIN - MEDICINE MANAGEMENT
# =========================================================

@app.route("/admin-medicines", methods=["GET"])
@jwt_required()
def admin_get_medicines():
    try:
        connection = get_db_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute("""
            SELECT
                id,
                medicine_name,
                generic_name,
                category,
                price,
                stock,
                prescription_required,
                created_at
            FROM medicines
            ORDER BY medicine_name
        """)

        medicines = cursor.fetchall()

        cursor.close()
        connection.close()

        return {"medicines": medicines}, 200

    except mysql.connector.Error as e:
        return {
            "message": "Unable to fetch medicines.",
            "error": str(e)
        }, 500


@app.route("/admin-medicines", methods=["POST"])
@jwt_required()
def admin_add_medicine():
    try:
        data = request.get_json()

        medicine_name = data.get("medicine_name")
        generic_name = data.get("generic_name")
        category = data.get("category")
        price = data.get("price")
        stock = data.get("stock")
        prescription_required = data.get("prescription_required", True)

        if not medicine_name or price is None or stock is None:
            return {
                "message": "Medicine name, price and stock are required."
            }, 400

        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute("""
            INSERT INTO medicines
            (
                medicine_name,
                generic_name,
                category,
                price,
                stock,
                prescription_required
            )
            VALUES (%s, %s, %s, %s, %s, %s)
        """, (
            medicine_name,
            generic_name,
            category,
            price,
            stock,
            prescription_required
        ))

        connection.commit()

        medicine_id = cursor.lastrowid

        cursor.close()
        connection.close()

        return {
            "message": "Medicine added successfully.",
            "medicine_id": medicine_id
        }, 201

    except mysql.connector.Error as e:
        return {
            "message": "Unable to add medicine.",
            "error": str(e)
        }, 500


@app.route("/admin-medicines/<int:medicine_id>", methods=["PUT"])
@jwt_required()
def admin_update_medicine(medicine_id):
    try:
        data = request.get_json()

        medicine_name = data.get("medicine_name")
        generic_name = data.get("generic_name")
        category = data.get("category")
        price = data.get("price")
        stock = data.get("stock")
        prescription_required = data.get(
            "prescription_required",
            True
        )

        if not medicine_name or price is None or stock is None:
            return {
                "message": "Medicine name, price and stock are required."
            }, 400

        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute("""
            UPDATE medicines
            SET
                medicine_name = %s,
                generic_name = %s,
                category = %s,
                price = %s,
                stock = %s,
                prescription_required = %s
            WHERE id = %s
        """, (
            medicine_name,
            generic_name,
            category,
            price,
            stock,
            prescription_required,
            medicine_id
        ))

        if cursor.rowcount == 0:
            cursor.close()
            connection.close()

            return {
                "message": "Medicine not found."
            }, 404

        connection.commit()

        cursor.close()
        connection.close()

        return {
            "message": "Medicine updated successfully."
        }, 200

    except mysql.connector.Error as e:
        return {
            "message": "Unable to update medicine.",
            "error": str(e)
        }, 500


@app.route("/admin-medicines/<int:medicine_id>", methods=["DELETE"])
@jwt_required()
def admin_delete_medicine(medicine_id):
    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute(
            "DELETE FROM medicines WHERE id = %s",
            (medicine_id,)
        )

        if cursor.rowcount == 0:
            cursor.close()
            connection.close()

            return {
                "message": "Medicine not found."
            }, 404

        connection.commit()

        cursor.close()
        connection.close()

        return {
            "message": "Medicine deleted successfully."
        }, 200

    except mysql.connector.Error as e:
        connection.rollback()

        cursor.close()
        connection.close()

        return {
            "message": "Unable to delete medicine. It may be used in existing prescriptions or orders.",
            "error": str(e)
        }, 400
    
if __name__ == "__main__":
    app.run(debug=True)