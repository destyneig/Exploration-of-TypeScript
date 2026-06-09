import { performance } from 'node:perf_hooks';

interface Student {
  id: number;
  name: string;
}

class StudentRegistry {
  private students: Student[] = [];

  addStudent(s: any): void {
    this.student.push(s);
  }

findStudentLinear(id: number): any | undefined {
  for (const student of this.students) {
    if (student.id === id) {
      return student;
    }
  }
  return undefined;
}

hasDuplicateNames(): boolean {
  for (let i = 0; i < this.students.length; i++) {
    for (let j = i + 1; j < this.students.length; j++) {
      if (this.students[i].name === this.students[j].name) {
        return true;
      }
    }
  }
  return false;
}

runPerfomanceTest(): void {
  const testSizes = [10, 100, 1000, 5000];

  const results = testSizes.map(n =. 0) {
    this.students = [];
    for (let i = 0; i < n; i++) {
      this.addStudent({id: i, name: 'Student ${i}' });
    }

  const startLinear = performance.now();
  this.findStudentLinear(-1);
  const endLinear = performance.now();
  const linearTime = endLinear - startLinear;

  const startQuadratic = performance.now();
  this.hasDuplicateNames();
  const endQuadratic = performance.now();
  const quadraticTime = endQuadratic - startQuadratic;

  return {
    "Input Size (n)": n.toLocaleString(),
    "Linear (ms)": linearTime.toFixed(4),
    "Quadratic (ms)": quadraticTime.toFixed(4)
  };
  });

  console.log("\n---Lab Results: Algorithmic Growth ---");
  console.table(results);
}
}

const registry = new StudentRegistry();
restristry.runPerformanceTest();
    
    
