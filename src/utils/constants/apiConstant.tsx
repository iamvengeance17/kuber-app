export default {
    LOGIN: '/api/login',
    ATTENDANCEIN:'/generate_attendance_qr',
    ATTENDANCEOUT:'/generate_attendance_qr',
    // TUDIPBIRTHDAY:`/api/birthday_anniversary?fetch_type=birthday&from_date=${moment(startmonthdata).format('YYYY-MM-01')}&to_date=${moment(lastmonthdata).format('YYYY-MM-' + moment().daysInMonth())}&orderby=name&is_active=1&happy=0`,
    // TUDIPANNIVERSARY:`/api/birthday_anniversary?fetch_type=anniversary&from_date=${moment(startmonthdata).format('YYYY-MM-01')}&to_date=${moment(lastmonthdata).format('YYYY-MM-' + moment().daysInMonth())}&orderby=name&is_active=1&happy=0`,
    SERVICEREQUESTCARD:`/service-requests?page=0&pageSize=30`,
    BACKGROUNDINFOGET:`/users/background-info`,
    skill:'/users/qualification-skill-set',
    set:'/users/qualification-set'

    
}
