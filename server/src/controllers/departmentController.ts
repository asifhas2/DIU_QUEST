import { Request, Response } from 'express';
import { Department } from '../models/Department.js';
import { Club } from '../models/Club.js';

// GET /api/departments
export async function getDepartments(_req: Request, res: Response): Promise<void> {
  try {
    const departments = await Department.find().sort({ code: 1 });
    res.status(200).json({
      count: departments.length,
      departments,
    });
  } catch (err: any) {
    console.error('[getDepartments] Error:', err);
    res.status(500).json({ error: 'Internal server error fetching departments' });
  }
}

// GET /api/clubs
export async function getClubs(req: Request, res: Response): Promise<void> {
  try {
    const { gate, dept } = req.query;
    const query: any = {};
    if (gate && ['technical', 'non_technical'].includes(gate as string)) {
      query.gate = gate;
    }
    if (dept) {
      query.departmentCodes = dept;
    }

    const clubs = await Club.find(query).sort({ gate: 1, category: 1, name: 1 });
    res.status(200).json({
      count: clubs.length,
      clubs,
    });
  } catch (err: any) {
    console.error('[getClubs] Error:', err);
    res.status(500).json({ error: 'Internal server error fetching clubs' });
  }
}
