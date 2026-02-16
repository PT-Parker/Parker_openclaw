import { NextRequest, NextResponse } from "next/server";
import { getAllSkills, addCustomSkill, updateSkill, deleteCustomSkill } from "@/lib/skills-store";
import { Skill } from "@/types/skill";

export async function GET() {
  const skills = getAllSkills();
  return NextResponse.json(skills);
}

export async function POST(req: NextRequest) {
  try {
    const body: Skill = await req.json();
    if (!body.id || !body.name) {
      return NextResponse.json({ error: "id 和 name 為必填" }, { status: 400 });
    }
    const allSkills = getAllSkills();
    if (allSkills.some((s) => s.id === body.id)) {
      return NextResponse.json({ error: "此 ID 已存在" }, { status: 409 });
    }
    const skill = addCustomSkill(body);
    return NextResponse.json(skill, { status: 201 });
  } catch {
    return NextResponse.json({ error: "無效的請求" }, { status: 400 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...updates } = body;
    if (!id) {
      return NextResponse.json({ error: "id 為必填" }, { status: 400 });
    }
    const skill = updateSkill(id, updates);
    if (!skill) {
      return NextResponse.json({ error: "找不到可更新的 skill" }, { status: 404 });
    }
    return NextResponse.json(skill);
  } catch {
    return NextResponse.json({ error: "無效的請求" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "id 為必填" }, { status: 400 });
    }
    const success = deleteCustomSkill(id);
    if (!success) {
      return NextResponse.json({ error: "找不到可刪除的 skill" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "無效的請求" }, { status: 400 });
  }
}
