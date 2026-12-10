const SUBJECTS = [
  { code: 'ITS120P', title: 'Applications Development', slots: 3 },
  { code: 'ITS121P', title: 'Information Assurance', slots: 0 },
  { code: 'CS101', title: 'Computer Programming 1', slots: 12 },
];

function listSubjects() {
  return SUBJECTS;
}

function findSubject(code) {
  if (typeof code !== 'string') return null;
  return SUBJECTS.find(s => s.code.toUpperCase() === code.toUpperCase()) || null;
}

function reserveSlot(code) {
  const subject = findSubject(code);

  if (!subject) {
    return { status: 404, message: 'Subject not found' };
  }
  if (subject.slots === 0) {
    return { status: 409, message: 'No slots left' };
  }

  subject.slots = subject.slots - 1;
  return { status: 201, message: 'Slot reserved', slotsLeft: subject.slots };
}

module.exports = { listSubjects, findSubject, reserveSlot, SUBJECTS };
