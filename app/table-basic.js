import React from 'react';
import { Table } from 'antd';

const TableBasic = () => {

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Class',
      dataIndex: 'class',
      key: 'class',
    },
    {
      title: 'Score',
      dataIndex: 'score',
      key: 'score',
    },
  ];

  const dataSource = [
    {
      key: '1',
      name: 'Alycia Botak',
      class: '10A',
      score: 95,
    },
    {
      key: '2',
      name: 'Alycia Rambut',
      class: '10B',
      score: 87,
    },
    {
      key: '3',
      name: 'Alycia Smith',
      class: '10A',
      score: 92,
    },
    {
      key: '4',
      name: 'Alycia Johnson',
      class: '10C',
      score: 78,
    },
    {
      key: '5',
      name: 'Alycia Davis',
      class: '10B',
      score: 89,
    },
    {
      key: '6',
      name: 'Alycia Miller',
      class: '10C',
      score: 83,
    },
    {
      key: '7',
      name: 'HAiya Lee',
      class: '10A',
      score: 96,
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2>Student Records</h2>
      <Table 
        columns={columns} 
        dataSource={dataSource}
        pagination={false}
      />
    </div>
  );
};

export default TableBasic;