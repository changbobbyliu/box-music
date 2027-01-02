import type { Meta, StoryObj } from '@storybook/react-native';
import { Typography } from 'heroui-native/text';
import { View } from 'react-native';

import { CardGrid } from '../organisms/card-grid';
import { AuthTemplate } from './auth-template';
import { DashboardTemplate } from './dashboard-template';

function Slot({ name }: { name: string }) {
  return (
    <View className="bg-surface-tertiary min-h-24 items-center justify-center rounded-2xl p-4">
      <Typography color="muted">{name}</Typography>
    </View>
  );
}

const meta = { title: 'Templates', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Auth: Story = {
  render: () => <AuthTemplate brand={<Slot name="Brand" />} form={<Slot name="Form" />} />,
};

export const Dashboard: Story = {
  render: () => (
    <DashboardTemplate>
      <Slot name="Section" />
      <CardGrid>
        {/* The missing item should leave no gap between One and Two. */}
        {['One', null, 'Two', 'Three', 'Four'].map(
          (name) => name && <Slot key={name} name={name} />,
        )}
      </CardGrid>
    </DashboardTemplate>
  ),
};
