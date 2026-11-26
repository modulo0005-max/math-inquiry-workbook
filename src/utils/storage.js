const CURRENT_TOPIC_KEY = 'bia_math_current_topic_id';
const STUDENT_INFO_KEY = 'bia_math_student_info';
const REPORT_CONTENT_KEY = 'bia_math_report_markdown';

export const defaultStudentInfo = {
  school: '비아고등학교',
  grade: '2',
  classNum: '1',
  studentNum: '',
  name: ''
};

export function loadCurrentTopicId() {
  try {
    return localStorage.getItem(CURRENT_TOPIC_KEY) || 'D01';
  } catch (e) {
    return 'D01';
  }
}

export function saveCurrentTopicId(id) {
  try {
    localStorage.setItem(CURRENT_TOPIC_KEY, id);
  } catch (e) {
    console.error(e);
  }
}

export function loadStudentInfo() {
  try {
    const info = localStorage.getItem(STUDENT_INFO_KEY);
    return info ? JSON.parse(info) : { ...defaultStudentInfo };
  } catch (e) {
    return { ...defaultStudentInfo };
  }
}

export function saveStudentInfo(info) {
  try {
    localStorage.setItem(STUDENT_INFO_KEY, JSON.stringify(info));
  } catch (e) {
    console.error(e);
  }
}

export function loadReportContent(topicId) {
  try {
    const all = JSON.parse(localStorage.getItem(REPORT_CONTENT_KEY) || '{}');
    return all[topicId] || '';
  } catch (e) {
    return '';
  }
}

export function saveReportContent(topicId, markdown) {
  try {
    const all = JSON.parse(localStorage.getItem(REPORT_CONTENT_KEY) || '{}');
    all[topicId] = markdown;
    localStorage.setItem(REPORT_CONTENT_KEY, JSON.stringify(all));
  } catch (e) {
    console.error(e);
  }
}
