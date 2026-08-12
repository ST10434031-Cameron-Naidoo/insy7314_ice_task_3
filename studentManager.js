class StudentManager {

    constructor() {
        this.students=[];
    }

    addStudent(student){

        const idExists=this.students.some(s=>s.id===student.id);

        //Check if a student with the same ID exists already
        if(idExists){
            console.error(`Student with ID ${student.id} already exists.`);
            return false;
        }

        //Add the new student if they dont exist already
        this.students.push(student);
        return true;
    }

    removeStudent(id){

        //Check if a student exists 
        const index=this.students.findIndex(s=> s.id === id);

        //Student does not exist
        if(index===-1){
            console.error(`Student with ID ${id} cannot be found.`);
            return false;
        }

        //Student exists: remove
        this.students.splice(index,1);
        return true;

    }
    
    updateMarks(id, marks){
        
        //Check if a student exists 
        const student=this.students.find(s=> s.id === id);

        //Student does not exist
        if(!student){
            console.error(`Student with ID ${id} cannot be found.`);
            return false;
        }

        //Student exists: update Marks
        student.marks=marks;
        return true;
    }

    getAverage(id){

        //Check if a student exists 
        const student=this.students.find(s=> s.id === id);

        //Student does not exist
        if(!student){
            console.error(`Student with ID ${id} cannot be found.`);
            return false;
        }

        if(student.marks.length===0){
            return 0;
        }
        //Student exists: update Marks
        const average=student.marks.reduce((acc,curr)=> acc+curr, 0)/student.marks.length;
        return average;
    }

    getTopStudent(){

        if(this.students.length===0){
            return null;
        }

        let topStudent=this.students[0];
        let topAverage=this.getAverage(topStudent.id);

        for(const student of this.students){
            
            const currentAverage=this.getAverage(student.id);

            if(currentAverage>topAverage){
                topAverage=currentAverage;
                topStudent=student;
            }
        }

        return topStudent;
    }

    listStudents(){

        return this.students;
    }

    getClassAverage(){

        if(this.students.length===0){
            return null;
        }

        let totalAverageSum=0;

        for(const student of this.students){
            totalAverageSum+=this.getAverage(student.id);
        }

        return totalAverageSum/this.students.length; 
    }
}

//create instance of the manager
const manager=new StudentManager();

//helper function to re-render table and statistics
function render(){
    const tableBody=document.getElementById('student-table-body');
    //clear rows
    tableBody.innerHTML='';

    //repopulate student rows
    manager.listStudents().forEach( student => {
        const avg=manager.getAverage(student.id);
        const row=document.createElement('tr');
        row.innerHTML=`
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.marks.join(', ')}</td>
        <td>${avg !== null ? avg.toFixed(2) : 'N/A'}</td>
        `;
        tableBody.appendChild(row);
    });

    //update class average
    const classAvg=manager.getClassAverage();
    document.getElementById('class-average').textContent=
        classAvg > 0? classAvg.toFixed(2) : 'N/A';

    //update top student
    const topStudent=manager.getTopStudent();
    document.getElementById('top-student').textContent =
        topStudent ? `${topStudent.name} (${manager.getAverage(topStudent.id).toFixed(2)})`: 'N/A';
}

//event listener: add student
document.getElementById('add-student-form')?.addEventListener('submit', (e) =>{
    e.preventDefault();
    const id=Number(document.getElementById('student-id').value);
    const name=document.getElementById('student-name').value;
    const rawMarks=document.getElementById('student-marks').value;

    //Convert comma separated string to array of numbers
    const marks=rawMarks.split(',').map(m=> Number(m.trim())).filter(m => !isNaN(m));

    if(manager.addStudent({ id, name, marks})){
        e.target.reset();
        render();
    }
    else{
        alert(`Student with ID ${id} already exists!`)
    }
});

//event listener: update marks
document.getElementById('update-marks-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = Number(document.getElementById('update-id').value);
    const marksRaw = document.getElementById('update-marks').value;
    const marks = marksRaw.split(',').map(m => Number(m.trim())).filter(m => !isNaN(m));

    if (manager.updateMarks(id, marks)) {
        e.target.reset();
        render();
    } 
    else {
        alert(`Student with ID ${id} not found!`);
    }
});

//event listener: delete marks
document.getElementById('remove-student-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = Number(document.getElementById('remove-id').value);

    if (manager.removeStudent(id)) {
        e.target.reset();
        render();
    } else {
        alert(`Student with ID ${id} not found!`);
    }
});