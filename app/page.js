'use client';
import React from "react";
import { Form, Input, Button, Select, message, Card, Typography } from "antd";

const { TextArea } = Input;
const { Title } = Typography;

export default function Assignment14() {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log("Form Data:", values);
    message.success("Registration submitted successfully!");
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Validation Failed:", errorInfo);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f7fa",
        padding: "40px",
      }}
    >
      <Card
        style={{
          width: "100%",
          maxWidth: "600px",
          borderRadius: "12px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
        }}
      >
        <Title
          level={2}
          style={{ textAlign: "center", marginBottom: "30px", color: "#1677ff" }}
        >
          Extracurricular Registration Form
        </Title>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
        >
          <Form.Item
            label="Student Name"
            name="studentName"
            rules={[{ required: true, message: "Please enter your name" }]}
          >
            <Input placeholder="Enter your full name" size="large" />
          </Form.Item>

          <Form.Item
            label="Grade"
            name="grade"
            rules={[{ required: true, message: "Please select your grade" }]}
          >
            <Select placeholder="Select Grade" size="large">
              <Select.Option value="X">X RPL</Select.Option>
              <Select.Option value="XI">XI RPL</Select.Option>
              <Select.Option value="XII">XII RPL</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Extracurricular Activity"
            name="activity"
            rules={[{ required: true, message: "Please select an activity" }]}
          >
            <Select placeholder="Select Activity" size="large">
              <Select.Option value="Basketball">Basketball</Select.Option>
              <Select.Option value="Futsal">Futsal</Select.Option>
              <Select.Option value="Music">Music</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Reason for Joining"
            name="reason"
            rules={[
              { required: true, message: "Please provide your reason" },
              { min: 10, message: "Reason must be at least 10 characters" },
            ]}
          >
            <TextArea
              rows={4}
              placeholder="Write at least 10 characters..."
              style={{ resize: "none" }}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              style={{
                borderRadius: "8px",
              }}
            >
              Register
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
