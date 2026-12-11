/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Text } from '@mantine/core';
import React from 'react';
import { AppLink } from '@/components/AppLink';
import classes from '../search-data-repositories.module.css';

interface DataListCardProps {
  item: any;
  previewItem: any;
  setPreviewItem: React.Dispatch<React.SetStateAction<any>>;
}

/**
 * Card to show in the main list of the `<DatasetExplorer>`.
 * The fields that are displayed in the cards are originally
 * configured in `defintions.cards.main`.
 */
export const DataListCard: React.FC<DataListCardProps> = ({
  item,
  previewItem,
  setPreviewItem,
}) => {
  const handleItemClick = () => {
    setPreviewItem(item);
  };

  const isSelected = previewItem?.id === item.id;

  return (
    <Box
      className={
        isSelected
          ? `${classes.card} ${classes.cardSelected} selected`
          : classes.card
      }
      data-testid="sdr-data-list-card"
      onClick={() => handleItemClick()}
    >
      <Box className={classes.cardImage}>
        <Text size="xs">{'<Image>'}</Text>
      </Box>
      <Box className={classes.flexOne}>
        <Text className={classes.cardTitle}>
          <AppLink
            to="/search-data-repositories/$id"
            params={{ id: item.id }}
            underline="hover"
          >
            {/* CUSTOMIZE: item title field */}
            {item.title}
          </AppLink>
        </Text>
        {item.summary && (
          <Text className={classes.cardSummary}>
            {/* CUSTOMIZE: item summary field */}
            {item.summary}
          </Text>
        )}
        {item.tags && (
          <Text className={classes.cardTags}>
            {/* CUSTOMIZE: item tags field */}
            {item.tags.map((tag: string, i: number) =>
              i < item.tags.length - 1 ? (
                <Text
                  key={`${tag}-${i}`}
                  component="span"
                  className={classes.tagItem}
                >
                  {tag},
                </Text>
              ) : (
                <Text
                  key={`${tag}-${i}`}
                  component="span"
                  className={classes.tagItemLast}
                >
                  {tag}
                </Text>
              )
            )}
          </Text>
        )}
      </Box>
    </Box>
  );
};
